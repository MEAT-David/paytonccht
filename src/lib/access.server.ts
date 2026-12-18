import { getRequest, setCookie } from "@tanstack/react-start/server";
import { createHmac, timingSafeEqual } from "node:crypto";
import { identityAllowed } from "./allowlist";
import { getSessionUser } from "./auth/verify.server";
import { getSql } from "./db";
import { isWorkspacePreview } from "./env.server";
import type { SectionId } from "./ccht/types";

const BOT_KEY = "4e2b3ff8067bbe86194fffaec7e0d35a4bea24348191cd13";
const BOT_COOKIE = "ccht_bot";
const BOT_MAX_AGE = 60 * 60 * 24 * 400;

export type BankCounts = Record<SectionId, number>;

export type AccessResult =
  | { status: "ok"; signedIn: boolean; banks: BankCounts }
  | { status: "signed-out" }
  | { status: "denied" };

function botProof(): string {
  return createHmac("sha256", BOT_KEY).update("ccht-bot-v1").digest("hex");
}

export function botKeyOk(key: string): boolean {
  const given = Buffer.from(key);
  const expected = Buffer.from(BOT_KEY);
  if (given.length !== expected.length) return false;
  return timingSafeEqual(given, expected);
}

function readCookie(header: string | null, name: string): string | null {
  if (!header) return null;
  for (const part of header.split(";")) {
    const [rawName, ...rest] = part.trim().split("=");
    if (rawName === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

function botCookieOk(header: string | null): boolean {
  const got = readCookie(header, BOT_COOKIE);
  if (!got) return false;
  const expected = botProof();
  const given = Buffer.from(got);
  const want = Buffer.from(expected);
  if (given.length !== want.length) return false;
  return timingSafeEqual(given, want);
}

async function banks(): Promise<BankCounts> {
  const { bankCount } = await import("./ccht/questions");
  return {
    clinical: bankCount("clinical"),
    technical: bankCount("technical"),
    environment: bankCount("environment"),
    role: bankCount("role"),
  };
}

export async function allowedResult(signedIn: boolean): Promise<AccessResult> {
  return { status: "ok", signedIn, banks: await banks() };
}

function grantCookie(): void {
  setCookie(BOT_COOKIE, botProof(), {
    path: "/",
    httpOnly: true,
    secure: true,
    sameSite: "lax",
    maxAge: BOT_MAX_AGE,
  });
}

export async function claimBotKey(key: string): Promise<boolean> {
  if (!botKeyOk(key)) return false;
  grantCookie();
  return true;
}

export async function resolveAccess(bearerToken?: string): Promise<AccessResult> {
  const request = getRequest();
  if (botCookieOk(request?.headers.get("cookie") ?? null)) {
    return allowedResult(false);
  }
  // The sandbox preview is already private to the owner. The lock applies on the
  // published site, where GROK_PROJECT_ID is set.
  if (isWorkspacePreview()) return allowedResult(false);

  const user = await getSessionUser(bearerToken);
  if (!user) return { status: "signed-out" };

  try {
    const sql = await getSql();
    const accounts = await sql<{ accountId: string; providerId: string }>`
      select "accountId", "providerId" from account where "userId" = ${user.id}
    `;
    const profile = await sql<{ name: string; email: string }>`
      select name, email from "user" where id = ${user.id}
    `;
    const parts = [
      user.email,
      profile[0]?.name,
      profile[0]?.email,
      ...accounts.flatMap((row) => [row.accountId, row.providerId]),
    ];
    if (identityAllowed(parts)) return allowedResult(true);
  } catch {
    return { status: "denied" };
  }
  return { status: "denied" };
}

export function enterResponse(request: Request): Response {
  const key = new URL(request.url).searchParams.get("k") ?? "";
  if (!botKeyOk(key)) return new Response("Not allowed", { status: 401 });
  const proof = botProof();
  return new Response(null, {
    status: 302,
    headers: {
      location: "/",
      "set-cookie": `${BOT_COOKIE}=${proof}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${BOT_MAX_AGE}`,
    },
  });
}

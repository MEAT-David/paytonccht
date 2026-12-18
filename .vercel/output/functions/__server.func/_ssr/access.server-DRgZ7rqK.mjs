import { o as getRequest, s as setCookie$1 } from "./ssr.mjs";
import { r as getSql } from "./db-BCigAIZQ.mjs";
import { a as isWorkspacePreview } from "./server-C-A3reD7.mjs";
import { getSessionUser } from "./verify.server-DBH05MSH.mjs";
import { createHmac, timingSafeEqual } from "node:crypto";
//#region node_modules/.nitro/vite/services/ssr/assets/access.server-DRgZ7rqK.js
var ALLOWED_IDS = ["1823067442031026176", "3410392999"];
var ALLOWED_HANDLES = ["david_m_tx_", "payton_mckee"];
/** True when any identity fragment is one of the two allowed X accounts. */
function identityAllowed(parts) {
	const blob = parts.filter((part) => Boolean(part)).join(" ").toLowerCase();
	if (!blob) return false;
	return ALLOWED_IDS.some((id) => blob.includes(id)) || ALLOWED_HANDLES.some((handle) => blob.includes(handle));
}
var BOT_KEY = "4e2b3ff8067bbe86194fffaec7e0d35a4bea24348191cd13";
var BOT_COOKIE = "ccht_bot";
var BOT_MAX_AGE = 3456e4;
function botProof() {
	return createHmac("sha256", BOT_KEY).update("ccht-bot-v1").digest("hex");
}
function botKeyOk(key) {
	const given = Buffer.from(key);
	const expected = Buffer.from(BOT_KEY);
	if (given.length !== expected.length) return false;
	return timingSafeEqual(given, expected);
}
function readCookie(header, name) {
	if (!header) return null;
	for (const part of header.split(";")) {
		const [rawName, ...rest] = part.trim().split("=");
		if (rawName === name) return decodeURIComponent(rest.join("="));
	}
	return null;
}
function botCookieOk(header) {
	const got = readCookie(header, BOT_COOKIE);
	if (!got) return false;
	const expected = botProof();
	const given = Buffer.from(got);
	const want = Buffer.from(expected);
	if (given.length !== want.length) return false;
	return timingSafeEqual(given, want);
}
async function banks() {
	const { bankCount } = await import("./questions-Z52fK9AV.mjs");
	return {
		clinical: bankCount("clinical"),
		technical: bankCount("technical"),
		environment: bankCount("environment"),
		role: bankCount("role")
	};
}
async function allowedResult(signedIn) {
	return {
		status: "ok",
		signedIn,
		banks: await banks()
	};
}
function grantCookie() {
	setCookie$1(BOT_COOKIE, botProof(), {
		path: "/",
		httpOnly: true,
		secure: true,
		sameSite: "lax",
		maxAge: BOT_MAX_AGE
	});
}
async function claimBotKey(key) {
	if (!botKeyOk(key)) return false;
	grantCookie();
	return true;
}
async function resolveAccess(bearerToken) {
	if (botCookieOk(getRequest()?.headers.get("cookie") ?? null)) return allowedResult(false);
	if (isWorkspacePreview()) return allowedResult(false);
	const user = await getSessionUser(bearerToken);
	if (!user) return { status: "signed-out" };
	try {
		const sql = await getSql();
		const accounts = await sql`
      select "accountId", "providerId" from account where "userId" = ${user.id}
    `;
		const profile = await sql`
      select name, email from "user" where id = ${user.id}
    `;
		if (identityAllowed([
			user.email,
			profile[0]?.name,
			profile[0]?.email,
			...accounts.flatMap((row) => [row.accountId, row.providerId])
		])) return allowedResult(true);
	} catch {
		return { status: "denied" };
	}
	return { status: "denied" };
}
function enterResponse(request) {
	if (!botKeyOk(new URL(request.url).searchParams.get("k") ?? "")) return new Response("Not allowed", { status: 401 });
	const proof = botProof();
	return new Response(null, {
		status: 302,
		headers: {
			location: "/",
			"set-cookie": `${BOT_COOKIE}=${proof}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${BOT_MAX_AGE}`
		}
	});
}
//#endregion
export { allowedResult, claimBotKey, enterResponse, resolveAccess };

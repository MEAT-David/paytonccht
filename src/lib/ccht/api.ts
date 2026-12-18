import { createServerFn } from "@tanstack/react-start";
import { authMiddleware } from "@/lib/auth/middleware";
import type { Mode, SectionId } from "./types";

const SECTIONS = new Set(["clinical", "technical", "environment", "role", "mix"]);
const MODES = new Set(["full", "retest", "drill", "mix", "quest"]);

export type TutorCall = {
  id: string;
  order: [number, number, number, number];
  picked: number | null;
  mode: Mode;
  setSection: SectionId | "mix";
  index: number;
  total: number;
};

function asTutorCall(input: TutorCall): TutorCall {
  if (!input || typeof input.id !== "string" || !MODES.has(input.mode) || !SECTIONS.has(input.setSection)) {
    throw new Error("Bad tutor request");
  }
  const order = input.order;
  if (!Array.isArray(order) || order.length !== 4) throw new Error("Bad tutor request");
  const seen = new Set(order);
  if (seen.size !== 4 || order.some((n) => n !== 0 && n !== 1 && n !== 2 && n !== 3)) {
    throw new Error("Bad tutor request");
  }
  const picked = input.picked == null ? null : Number(input.picked);
  if (picked != null && (picked < 0 || picked > 3 || !Number.isInteger(picked))) throw new Error("Bad tutor request");
  const index = Math.max(1, Math.min(40, Math.round(Number(input.index)) || 1));
  const total = Math.max(1, Math.min(40, Math.round(Number(input.total)) || 1));
  return {
    id: input.id.slice(0, 80),
    order: [order[0], order[1], order[2], order[3]],
    picked,
    mode: input.mode,
    setSection: input.setSection,
    index,
    total,
  };
}

export const accessCheck = createServerFn({ method: "GET" }).handler(async () => {
  const { resolveAccess } = await import("@/lib/access.server");
  return resolveAccess();
});

export const claimBot = createServerFn({ method: "POST" })
  .validator((key: string) => (typeof key === "string" ? key : ""))
  .handler(async ({ data }) => {
    const { allowedResult, claimBotKey } = await import("@/lib/access.server");
    const ok = await claimBotKey(data);
    if (!ok) return { status: "denied" as const };
    return allowedResult(false);
  });

export const drawSet = createServerFn({ method: "POST" })
  .validator((input: { section: string; mode: string; missedIds: string[] }) => {
    if (!input || !SECTIONS.has(input.section) || !MODES.has(input.mode)) {
      throw new Error("Bad set");
    }
    const missedIds = Array.isArray(input.missedIds)
      ? input.missedIds.filter((id) => typeof id === "string").slice(0, 30)
      : [];
    return {
      section: input.section as SectionId | "mix",
      mode: input.mode as Mode,
      missedIds,
    };
  })
  .handler(async ({ data }) => {
    const { resolveAccess } = await import("@/lib/access.server");
    const access = await resolveAccess();
    if (access.status !== "ok") return null;
    const { buildSet } = await import("@/lib/ccht/draw.server");
    return buildSet(data);
  });

export const gradePick = createServerFn({ method: "POST" })
  .validator((input: { id: string; choice: number }) => {
    if (!input || typeof input.id !== "string" || typeof input.choice !== "number") {
      throw new Error("Bad answer");
    }
    return { id: input.id, choice: input.choice };
  })
  .handler(async ({ data }) => {
    const { resolveAccess } = await import("@/lib/access.server");
    const access = await resolveAccess();
    if (access.status !== "ok") return null;
    const { revealQuestion } = await import("@/lib/ccht/draw.server");
    return revealQuestion(data.id, data.choice);
  });

export const loadProgress = createServerFn({ method: "GET" })
  .middleware([authMiddleware])
  .handler(async ({ context }) => {
    const { readProgress } = await import("@/lib/ccht/progress.server");
    return readProgress(context.userId);
  });

export const saveProgress = createServerFn({ method: "POST" })
  .middleware([authMiddleware])
  .validator((payload: string) => (typeof payload === "string" ? payload.slice(0, 200_000) : ""))
  .handler(async ({ context, data }) => {
    if (!data) return false;
    const { writeProgress } = await import("@/lib/ccht/progress.server");
    await writeProgress(context.userId, data);
    return true;
  });

export const tutorBrief = createServerFn({ method: "POST" })
  .validator((input: TutorCall) => asTutorCall(input))
  .handler(async ({ data }) => {
    const { resolveAccess } = await import("@/lib/access.server");
    const access = await resolveAccess();
    if (access.status !== "ok") return { ok: false as const, error: "Sign in first." };
    const { tutorInstructions } = await import("@/lib/ccht/tutor.server");
    const instructions = tutorInstructions(data);
    if (!instructions) return { ok: false as const, error: "That question isn't in the bank." };
    return { ok: true as const, instructions };
  });

export const tutorStart = createServerFn({ method: "POST" })
  .validator((input: TutorCall) => asTutorCall(input))
  .handler(async ({ data }) => {
    const { resolveAccess } = await import("@/lib/access.server");
    const access = await resolveAccess();
    if (access.status !== "ok") return { ok: false as const, error: "Sign in first." };
    const { startTutorSession } = await import("@/lib/ccht/tutor.server");
    return startTutorSession(data);
  });

export const tutorReply = createServerFn({ method: "POST" })
  .validator((input: { call: TutorCall; turns: { role: string; text: string }[] }) => {
    const call = asTutorCall(input?.call);
    const turns = Array.isArray(input?.turns) ? input.turns : [];
    const clean = turns
      .filter((turn) => turn && (turn.role === "user" || turn.role === "assistant") && typeof turn.text === "string")
      .slice(-12)
      .map((turn) => ({
        role: turn.role as "user" | "assistant",
        text: turn.text.slice(0, 2000),
      }));
    return { call, turns: clean };
  })
  .handler(async ({ data }) => {
    const { resolveAccess } = await import("@/lib/access.server");
    const access = await resolveAccess();
    if (access.status !== "ok") return { ok: false as const, error: "Sign in first." };
    const { replyAsTutor } = await import("@/lib/ccht/tutor.server");
    return replyAsTutor(data.call, data.turns);
  });

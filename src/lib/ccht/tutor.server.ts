import { QUESTION_MAP } from "./questions";
import { buildTutorBrief, type TutorBriefInput } from "./tutor-brief";
import type { Mode, SectionId } from "./types";

export type TutorRequest = {
  id: string;
  order: [number, number, number, number];
  picked: number | null;
  mode: Mode;
  setSection: SectionId | "mix";
  index: number;
  total: number;
};

export type TutorTurn = { role: "user" | "assistant"; text: string };

export function tutorInstructions(input: TutorRequest): string | null {
  const question = QUESTION_MAP.get(input.id);
  if (!question) return null;
  const payload: TutorBriefInput = { ...input, question };
  return buildTutorBrief(payload);
}

async function clientSecret(apiKey: string): Promise<string | null> {
  const res = await fetch("https://api.x.ai/v1/realtime/client_secrets", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({ expires_after: { seconds: 600 } }),
  });
  if (!res.ok) return null;
  const body = (await res.json()) as {
    value?: string;
    token?: string;
    client_secret?: { value?: string };
  };
  return body.value || body.client_secret?.value || body.token || null;
}

export async function startTutorSession(
  input: TutorRequest,
): Promise<{ ok: true; token: string | null; instructions: string } | { ok: false; error: string }> {
  const instructions = tutorInstructions(input);
  if (!instructions) return { ok: false, error: "That question isn't in the bank." };
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return { ok: true, token: null, instructions };
  try {
    const token = await clientSecret(apiKey);
    return { ok: true, token, instructions };
  } catch {
    return { ok: true, token: null, instructions };
  }
}

export async function replyAsTutor(
  input: TutorRequest,
  turns: TutorTurn[],
): Promise<{ ok: true; text: string } | { ok: false; error: string }> {
  const instructions = tutorInstructions(input);
  if (!instructions) return { ok: false, error: "That question isn't in the bank." };
  const apiKey = process.env.XAI_API_KEY;
  if (!apiKey) return { ok: false, error: "The tutor isn't available right now." };

  const history = turns
    .filter((turn) => (turn.role === "user" || turn.role === "assistant") && turn.text.trim())
    .slice(-12)
    .map((turn) => ({
      role: turn.role,
      content: turn.text.slice(0, 2000),
    }));

  const res = await fetch("https://api.x.ai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model: "grok-4.5",
      max_tokens: 700,
      messages: [{ role: "system", content: instructions }, ...history],
    }),
  });
  if (!res.ok) return { ok: false, error: "The tutor didn't answer. Try once more." };
  const body = (await res.json()) as { choices?: { message?: { content?: string } }[] };
  const text = body.choices?.[0]?.message?.content?.trim();
  if (!text) return { ok: false, error: "The tutor didn't answer. Try once more." };
  return { ok: true, text };
}

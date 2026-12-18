import type { Question, SectionId } from "../types";
import { clinicalQuestions } from "./clinical";
import { environmentQuestions } from "./environment";
import { roleQuestions } from "./role";
import { technicalQuestions } from "./technical";

export const QUESTIONS: Question[] = [
  ...clinicalQuestions,
  ...technicalQuestions,
  ...environmentQuestions,
  ...roleQuestions,
];

const ids = new Set<string>();
for (const question of QUESTIONS) {
  if (ids.has(question.id)) {
    throw new Error(`Duplicate question id: ${question.id}`);
  }
  ids.add(question.id);
  if (question.choices.length !== 4) {
    throw new Error(`Question ${question.id} needs 4 choices`);
  }
}

export const QUESTION_MAP: Map<string, Question> = new Map(
  QUESTIONS.map((question) => [question.id, question]),
);

export function questionsFor(section: SectionId): Question[] {
  return QUESTIONS.filter((question) => question.section === section);
}

export function bankCount(section: SectionId): number {
  return questionsFor(section).length;
}

function shuffle<T>(items: readonly T[]): T[] {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[swap];
    next[swap] = current;
  }
  return next;
}

/** Spread concepts so one idea is not repeated until others have been used. */
export function drawQuestions(pool: Question[], count: number): Question[] {
  const want = Math.min(count, pool.length);
  if (want <= 0) return [];
  const groups = new Map<string, Question[]>();
  for (const question of pool) {
    const list = groups.get(question.concept);
    if (list) list.push(question);
    else groups.set(question.concept, [question]);
  }
  const buckets = [...groups.values()].map((list) => shuffle(list));
  const picked: Question[] = [];
  while (picked.length < want) {
    let progressed = false;
    for (const bucket of shuffle(buckets)) {
      const next = bucket.pop();
      if (!next) continue;
      picked.push(next);
      progressed = true;
      if (picked.length >= want) break;
    }
    if (!progressed) break;
  }
  return shuffle(picked);
}

export function choiceOrder(): number[] {
  return shuffle([0, 1, 2, 3]);
}

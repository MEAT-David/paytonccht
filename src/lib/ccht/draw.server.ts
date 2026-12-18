import type { Mode, SectionId, Session } from "./types";
import { choiceOrder, drawQuestions, QUESTION_MAP, questionsFor } from "./questions";
import { MIX_COUNTS, QUEST_COUNTS, SECTION_META, SECTION_ORDER } from "./sections";

export function buildSet(input: {
  section: SectionId | "mix";
  mode: Mode;
  missedIds: string[];
}): Session | null {
  const { section, mode, missedIds } = input;
  let picked =
    mode === "mix"
      ? SECTION_ORDER.flatMap((id) => drawQuestions(questionsFor(id), MIX_COUNTS[id]))
      : mode === "quest"
        ? SECTION_ORDER.flatMap((id) => drawQuestions(questionsFor(id), QUEST_COUNTS[id]))
        : section === "mix"
        ? []
        : mode === "drill"
          ? drawQuestions(
              missedIds
                .map((id) => QUESTION_MAP.get(id))
                .filter((question): question is NonNullable<typeof question> =>
                  Boolean(question && question.section === section),
                ),
              Math.min(10, missedIds.length),
            )
          : drawQuestions(
              questionsFor(section),
              mode === "full" ? SECTION_META[section].full : SECTION_META[section].retest,
            );

  if (mode === "mix" || mode === "quest") picked = drawQuestions(picked, picked.length);
  if (picked.length === 0) return null;

  return {
    section,
    mode,
    items: picked.map((question) => ({
      id: question.id,
      order: choiceOrder(),
      section: question.section,
      concept: question.concept,
      stem: question.stem,
      choices: question.choices,
    })),
    cursor: 0,
    picks: picked.map(() => null),
    finished: false,
    correct: 0,
    freshGate: false,
    freshMastery: false,
    unlockedRewardId: null,
    questLimitMs: null,
    questRemainingMs: null,
    questExpired: false,
    questDrink: false,
  };
}

export function revealQuestion(id: string, choice: number) {
  const question = QUESTION_MAP.get(id);
  if (!question || choice < 0 || choice > 3) return null;
  return {
    correct: choice === question.answer,
    answer: question.answer,
    explain: question.explain,
    closer: question.closer ?? null,
  };
}

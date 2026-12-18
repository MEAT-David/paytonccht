export type SectionId = "clinical" | "technical" | "environment" | "role";

export type Mode = "full" | "retest" | "drill" | "mix" | "quest";

export type Question = {
  id: string;
  section: SectionId;
  /** Same concept id = alternate wording of one idea. Add more items with the same id to widen the bank. */
  concept: string;
  stem: string;
  choices: [string, string, string, string];
  answer: 0 | 1 | 2 | 3;
  explain: string;
  closer?: string;
};

export type SessionItem = {
  id: string;
  order: number[];
  section: SectionId;
  concept: string;
  stem: string;
  choices: [string, string, string, string];
  /** Filled in only after the answer is checked. Absent until then, on purpose. */
  answer?: 0 | 1 | 2 | 3;
  explain?: string;
  closer?: string;
};

export type Session = {
  section: SectionId | "mix";
  mode: Mode;
  items: SessionItem[];
  cursor: number;
  picks: Array<number | null>;
  finished: boolean;
  correct: number;
  freshGate: boolean;
  freshMastery: boolean;
  unlockedRewardId: string | null;
  /** Side-quest clock. Null means this set is not timed. */
  questLimitMs: number | null;
  questRemainingMs: number | null;
  questExpired: boolean;
  questDrink: boolean;
};

export type Attempt = {
  id: string;
  section: SectionId | "mix";
  mode: Mode;
  correct: number;
  total: number;
  percent: number;
  passed: boolean;
  at: number;
};

export type SectionState = {
  attempts: number;
  bestFullPercent: number | null;
  qualifyingFullAt: number | null;
  masteredAt: number | null;
  missedIds: string[];
  bestFullCorrect: number | null;
  bestFullTotal: number | null;
};

import type { Mode, SectionId, SectionState } from "./types";

export const PASS_PERCENT = 85;

export const SECTION_ORDER: SectionId[] = ["clinical", "technical", "environment", "role"];

export type SectionMeta = {
  id: SectionId;
  title: string;
  weight: string;
  blurb: string;
  full: number;
  retest: number;
};

export const SECTION_META: Record<SectionId, SectionMeta> = {
  clinical: {
    id: "clinical",
    title: "Clinical",
    weight: "48–52% of the exam",
    blurb: "The patient in the chair. Assessment, access, fluid, and what to do first.",
    full: 24,
    retest: 12,
  },
  technical: {
    id: "technical",
    title: "Technical",
    weight: "21–25% of the exam",
    blurb: "Machine, dialysate, water, and alarms. The safety devices stay on.",
    full: 16,
    retest: 10,
  },
  environment: {
    id: "environment",
    title: "Environment",
    weight: "13–17% of the exam",
    blurb: "Infection control, surfaces, spills, transfers, and the room itself.",
    full: 12,
    retest: 8,
  },
  role: {
    id: "role",
    title: "Role",
    weight: "10–14% of the exam",
    blurb: "Scope, documentation, privacy, and who you tell.",
    full: 12,
    retest: 8,
  },
};

export const MIX_COUNTS: Record<SectionId, number> = {
  clinical: 10,
  technical: 5,
  environment: 3,
  role: 2,
};

export const DINNER_CALLS = {
  heads: { place: "Red Robin", line: "Heads. Red Robin." },
  tails: { place: "Shady Oak’s BBQ", line: "Tails. Shady Oak’s BBQ." },
} as const;

export type DinnerCall = keyof typeof DINNER_CALLS;

export const REWARDS = [
  {
    id: "ice",
    need: 1,
    title: "Ice cream",
    place: "Your pick",
    note: "One section mastered. Get the ice cream. Skip the speech.",
  },
  {
    id: "drink",
    need: 2,
    title: "Fun drink",
    place: "Swig or Dutch Bros",
    note: "Two down. The drink is unlocked. The next section did not get easier.",
  },
  {
    id: "books",
    need: 3,
    title: "Book from B&N",
    place: "Barnes & Noble",
    note: "Three mastered. A book from Barnes & Noble. A receipt is enough.",
  },
  {
    id: "dinner",
    need: 4,
    title: "Dinner",
    place: "Flip the coin",
    note: "All four. Dinner is a coin flip. Heads is Red Robin. Tails is Shady Oak’s BBQ.",
  },
] as const;

export function emptySection(): SectionState {
  return {
    attempts: 0,
    bestFullPercent: null,
    qualifyingFullAt: null,
    masteredAt: null,
    missedIds: [],
    bestFullCorrect: null,
    bestFullTotal: null,
  };
}

export function neededCorrect(total: number): number {
  if (total <= 0) return 0;
  return Math.ceil((total * PASS_PERCENT) / 100 - 1e-9);
}

export function percentOf(correct: number, total: number): number {
  if (total <= 0) return 0;
  return Math.round((correct / total) * 100);
}

export function passLine(total: number): string {
  const need = neededCorrect(total);
  const shown = percentOf(need, total);
  if (shown === PASS_PERCENT) return `${need} of ${total}`;
  return `${need} of ${total}, which is ${shown}% once it has to be a whole number`;
}

export function passedScore(correct: number, total: number): boolean {
  return correct >= neededCorrect(total);
}

export function statusLabel(state: SectionState): string {
  if (state.masteredAt) return "Mastered";
  if (state.qualifyingFullAt) return "Retest open";
  if (state.attempts > 0) return "In progress";
  return "Not started";
}

export function nextUp(
  sections: Record<SectionId, SectionState>,
): { section: SectionId; mode: Mode } | null {
  const retest = SECTION_ORDER.find((id) => sections[id].qualifyingFullAt && !sections[id].masteredAt);
  if (retest) return { section: retest, mode: "retest" };
  const open = SECTION_ORDER.filter((id) => !sections[id].masteredAt);
  if (open.length === 0) return null;
  open.sort((a, b) => {
    const ap = sections[a].bestFullPercent ?? -1;
    const bp = sections[b].bestFullPercent ?? -1;
    if (ap !== bp) return ap - bp;
    return SECTION_ORDER.indexOf(a) - SECTION_ORDER.indexOf(b);
  });
  return { section: open[0], mode: "full" };
}

export const QUEST_COUNT = 15;

export const QUEST_COUNTS: Record<SectionId, number> = {
  clinical: 8,
  technical: 3,
  environment: 2,
  role: 2,
};

/** CCHT is 150 questions in 3 hours, about 72 seconds each. Fifteen questions at that pace is 18:00. */
export const EXAM_QUEST_MS = 18 * 60 * 1000;
export const EXAM_QUEST_LABEL = "18:00";

export const QUEST_STAGES: Array<{ limitMs: number | null; label: string }> = [
  { limitMs: null, label: "No clock" },
  { limitMs: 27 * 60 * 1000, label: "27:00" },
  { limitMs: 23 * 60 * 1000, label: "23:00" },
  { limitMs: 20 * 60 * 1000, label: "20:00" },
  { limitMs: 18 * 60 * 1000, label: "18:00" },
  { limitMs: 16 * 60 * 1000, label: "16:00" },
];

export function nextQuestStage(clears: number): {
  index: number;
  limitMs: number | null;
  label: string;
  fasterThanExam: boolean;
} {
  const last = QUEST_STAGES.length - 1;
  const index = Math.min(Math.max(clears, 0), last);
  const stage = QUEST_STAGES[index];
  return {
    index,
    limitMs: stage.limitMs,
    label: stage.label,
    fasterThanExam: stage.limitMs != null && stage.limitMs < EXAM_QUEST_MS,
  };
}

export function masteredCount(sections: Record<SectionId, SectionState>): number {
  return SECTION_ORDER.filter((id) => sections[id].masteredAt).length;
}

const DASH_LINES = [
  "Four gates. Eighty-five percent. No confetti.",
  "Max glanced at the tally and went back to sleep.",
  "The exam’s raw bar is about 74%. This trainer stays at 85% on purpose.",
  "Misses stay in the bank. They come back in different clothes.",
  "Max is not on the care team. Sox stayed in the enclosure.",
];

export function dashLine(seed: number): string {
  const index = ((seed % DASH_LINES.length) + DASH_LINES.length) % DASH_LINES.length;
  return DASH_LINES[index];
}

export function masteryFlavor(section: SectionId, count: number): string {
  const dry: Record<SectionId, string> = {
    clinical: "Clinical is mastered. The chair does not clap.",
    technical: "Technical is mastered. The water room remains undefeated, but you cleared the bar.",
    environment: "Environment is mastered. Contact time still means contact time.",
    role: "Role is mastered. Scope did not get wider. You just know where it ends.",
  };
  const withMax: Record<SectionId, string> = {
    clinical: "Clinical is mastered. Max acknowledges this by not knocking anything over.",
    technical: "Technical is mastered. Max does not read conductivity. You do.",
    environment: "Environment is mastered. Max does not do hand hygiene. You do.",
    role: "Role is mastered. Max has no scope of practice. You do.",
  };
  return count % 2 === 0 ? withMax[section] : dry[section];
}

export type Milestone = {
  id: string;
  title: string;
  detail: string;
};

export const MILESTONES: Milestone[] = [
  { id: "streak-5", title: "Five in a row", detail: "Five correct without a miss." },
  { id: "streak-10", title: "Ten in a row", detail: "Ten correct. One miss still resets it." },
  { id: "streak-25", title: "Twenty-five in a row", detail: "A long run. The bank is still bigger." },
  { id: "seen-50", title: "50 checked", detail: "Fifty answers in. Volume is the work." },
  { id: "seen-100", title: "100 checked", detail: "A hundred answers checked." },
  { id: "seen-250", title: "250 checked", detail: "That is a real pass through the material." },
  { id: "days-3", title: "Three-day streak", detail: "Three days in a row with at least one answer." },
  { id: "days-7", title: "Seven-day streak", detail: "A week of showing up." },
  { id: "perfect", title: "Clean set", detail: "Every question in a finished set was right." },
];

export function milestoneById(id: string): Milestone | undefined {
  return MILESTONES.find((item) => item.id === id);
}

export function chicagoToday(now = new Date()): string {
  return new Intl.DateTimeFormat("en-CA", { timeZone: "America/Chicago" }).format(now);
}

export function previousCalendarDay(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day - 1));
  return date.toISOString().slice(0, 10);
}

export type ProgressSnap = {
  streak: number;
  bestStreak: number;
  answered: number;
  correctTotal: number;
  dayStreak: number;
  lastStudyDay: string | null;
  milestones: string[];
};

export function nextMilestone(snap: ProgressSnap): { title: string; line: string } | null {
  const goals: Array<{ id: string; title: string; have: number; need: number }> = [
    { id: "streak-5", title: "Five in a row", have: snap.streak, need: 5 },
    { id: "streak-10", title: "Ten in a row", have: snap.streak, need: 10 },
    { id: "streak-25", title: "Twenty-five in a row", have: snap.bestStreak, need: 25 },
    { id: "seen-50", title: "50 checked", have: snap.answered, need: 50 },
    { id: "seen-100", title: "100 checked", have: snap.answered, need: 100 },
    { id: "seen-250", title: "250 checked", have: snap.answered, need: 250 },
    { id: "days-3", title: "Three-day streak", have: snap.dayStreak, need: 3 },
    { id: "days-7", title: "Seven-day streak", have: snap.dayStreak, need: 7 },
  ];
  const open = goals.find((goal) => !snap.milestones.includes(goal.id));
  if (!open) return null;
  return { title: open.title, line: `${Math.min(open.have, open.need)} of ${open.need}` };
}

export function recordAnswer(
  snap: ProgressSnap,
  hit: boolean,
  today = chicagoToday(),
): ProgressSnap & { fresh: string[] } {
  let dayStreak = snap.dayStreak;
  let lastStudyDay = snap.lastStudyDay;
  if (lastStudyDay !== today) {
    dayStreak = lastStudyDay === previousCalendarDay(today) ? dayStreak + 1 : 1;
    lastStudyDay = today;
  }
  const streak = hit ? snap.streak + 1 : 0;
  const bestStreak = Math.max(snap.bestStreak, streak);
  const answered = snap.answered + 1;
  const correctTotal = snap.correctTotal + (hit ? 1 : 0);
  const milestones = [...snap.milestones];
  const fresh: string[] = [];
  const earn = (id: string, when: boolean) => {
    if (when && !milestones.includes(id)) {
      milestones.push(id);
      fresh.push(id);
    }
  };
  earn("streak-5", streak >= 5);
  earn("streak-10", streak >= 10);
  earn("streak-25", streak >= 25);
  earn("seen-50", answered >= 50);
  earn("seen-100", answered >= 100);
  earn("seen-250", answered >= 250);
  earn("days-3", dayStreak >= 3);
  earn("days-7", dayStreak >= 7);
  return { streak, bestStreak, answered, correctTotal, dayStreak, lastStudyDay, milestones, fresh };
}

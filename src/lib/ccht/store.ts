import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { drawSet, gradePick, saveProgress } from "./api";
import {
  emptySection,
  masteredCount,
  milestoneById,
  percentOf,
  passedScore,
  recordAnswer,
  REWARDS,
  nextQuestStage,
  QUEST_COUNT,
  EXAM_QUEST_LABEL,
  type DinnerCall,
  type ProgressSnap,
} from "./sections";
import type { Mode, SectionId, SectionState, Session } from "./types";

type Attempt = {
  id: string;
  section: SectionId | "mix";
  mode: Mode;
  correct: number;
  total: number;
  percent: number;
  passed: boolean;
  at: number;
};

type Toast = { title: string; detail: string };

type CchtState = {
  sections: Record<SectionId, SectionState>;
  history: Attempt[];
  session: Session | null;
  reviewing: boolean;
  dinnerCall: DinnerCall | null;
  dinnerSpins: number;
  totalAttempts: number;
  streak: number;
  bestStreak: number;
  answered: number;
  correctTotal: number;
  dayStreak: number;
  lastStudyDay: string | null;
  milestones: string[];
  questStage: number;
  questDrinks: number;
  soundOn: boolean;
  hapticOn: boolean;
  toast: Toast | null;
  banks: Record<SectionId, number> | null;
  accountSignedIn: boolean;
  savedAt: number;
  startError: string | null;
  checkError: string | null;
  start: (section: SectionId | "mix", mode: Mode) => void;
  pick: (choice: number) => void;
  next: () => void;
  finish: (expired?: boolean) => void;
  freezeQuest: (leftMs: number) => void;
  pause: () => void;
  resume: () => void;
  drop: () => void;
  leaveResults: () => void;
  reset: () => void;
  flipDinner: () => void;
  dismissToast: () => void;
  toggleSound: () => void;
  toggleHaptic: () => void;
  noteAccess: (signedIn: boolean, banks: Record<SectionId, number>) => void;
  adoptRemote: (payload: string) => "ignore" | "local" | "remote";
};

function progressOf(state: CchtState): ProgressSnap {
  return {
    streak: state.streak,
    bestStreak: state.bestStreak,
    answered: state.answered,
    correctTotal: state.correctTotal,
    dayStreak: state.dayStreak,
    lastStudyDay: state.lastStudyDay,
    milestones: state.milestones,
  };
}

function blankSections(): Record<SectionId, SectionState> {
  return {
    clinical: emptySection(),
    technical: emptySection(),
    environment: emptySection(),
    role: emptySection(),
  };
}

function memoryStorage(): Storage {
  const memory = new Map<string, string>();
  return {
    get length() {
      return memory.size;
    },
    clear: () => memory.clear(),
    getItem: (key) => memory.get(key) ?? null,
    key: (index) => [...memory.keys()][index] ?? null,
    removeItem: (key) => {
      memory.delete(key);
    },
    setItem: (key, value) => {
      memory.set(key, value);
    },
  };
}

export const useCcht = create<CchtState>()(
  persist(
    (set, get) => ({
      sections: blankSections(),
      history: [],
      session: null,
      reviewing: false,
      dinnerCall: null,
      dinnerSpins: 0,
      totalAttempts: 0,
      streak: 0,
      bestStreak: 0,
      answered: 0,
      correctTotal: 0,
      dayStreak: 0,
      lastStudyDay: null,
      milestones: [],
      questStage: 0,
      questDrinks: 0,
      soundOn: true,
      hapticOn: true,
      toast: null,
      banks: null,
      accountSignedIn: false,
      savedAt: 0,
      startError: null,
      checkError: null,
      start: (section, mode) => {
        const missedIds = section === "mix" ? [] : get().sections[section].missedIds;
        set({ startError: null });
        void drawSet({ data: { section, mode, missedIds } })
          .then((session) => {
            if (!session) {
              set({ startError: "That set didn’t start. Try again." });
              return;
            }
            const stage = nextQuestStage(get().questStage);
            const stamped =
              mode === "quest"
                ? {
                    ...session,
                    questLimitMs: stage.limitMs,
                    questRemainingMs: stage.limitMs,
                    questExpired: false,
                    questDrink: false,
                  }
                : session;
            set({ session: stamped, reviewing: true, startError: null });
          })
          .catch(() => {
            set({ startError: "Couldn’t reach the question bank. Check the connection and try again." });
          });
      },
      pick: (choice) => {
        const session = get().session;
        if (!session || session.finished) return;
        const index = session.cursor;
        if (session.picks[index] != null) return;
        const id = session.items[index]?.id;
        if (!id) return;
        const picks = session.picks.slice();
        picks[index] = choice;
        set({ session: { ...session, picks }, checkError: null });
        const graded = Promise.race([
          gradePick({ data: { id, choice } }),
          new Promise<null>((_, reject) => {
            setTimeout(() => reject(new Error("timeout")), 8000);
          }),
        ]);
        void graded
          .then((result) => {
            if (!result) throw new Error("no result");
            const current = get().session;
            if (!current || current.finished || current.items[index]?.id !== id) return;
            const items = current.items.slice();
            items[index] = {
              ...items[index],
              answer: result.answer,
              explain: result.explain,
              closer: result.closer ?? undefined,
            };
            const hit = choice === result.answer;
            const recorded = recordAnswer(progressOf(get()), hit);
            const newest = recorded.fresh.at(-1);
            const milestone = newest ? milestoneById(newest) : undefined;
            set({
              session: { ...current, items },
              checkError: null,
              streak: recorded.streak,
              bestStreak: recorded.bestStreak,
              answered: recorded.answered,
              correctTotal: recorded.correctTotal,
              dayStreak: recorded.dayStreak,
              lastStudyDay: recorded.lastStudyDay,
              milestones: recorded.milestones,
              toast: milestone ? { title: milestone.title, detail: milestone.detail } : get().toast,
            });
          })
          .catch(() => {
            const current = get().session;
            if (!current) return;
            const nextPicks = current.picks.slice();
            if (nextPicks[index] === choice) nextPicks[index] = null;
            set({
              session: { ...current, picks: nextPicks },
              checkError: "Couldn’t check that answer. Try again.",
            });
          });
      },
      next: () =>
        set((state) => {
          const session = state.session;
          if (!session || session.finished) return state;
          if (session.picks[session.cursor] == null) return state;
          if (session.cursor >= session.items.length - 1) return state;
          return { session: { ...session, cursor: session.cursor + 1 } };
        }),
      finish: (expired = false) =>
        set((state) => {
          const session = state.session;
          if (!session || session.finished) return state;
          if (!expired) {
            if (session.picks.some((pick) => pick == null)) return state;
            if (session.items.some((item) => item.answer == null)) return state;
          }

          const total = session.items.length;
          let correct = 0;
          for (let index = 0; index < session.items.length; index += 1) {
            const item = session.items[index];
            if (session.picks[index] === item.answer) correct += 1;
          }
          const percent = percentOf(correct, total);
          const fullyAnswered =
            session.picks.every((pick) => pick != null) &&
            session.items.every((item) => item.answer != null);
          const questPerfect =
            session.mode === "quest" &&
            session.section === "mix" &&
            total === QUEST_COUNT &&
            correct === total &&
            fullyAnswered;
          const pass = session.mode === "quest" ? questPerfect : passedScore(correct, total);
          const now = Date.now();
          const before = masteredCount(state.sections);

          const sections: Record<SectionId, SectionState> = {
            clinical: { ...state.sections.clinical, missedIds: [...state.sections.clinical.missedIds] },
            technical: { ...state.sections.technical, missedIds: [...state.sections.technical.missedIds] },
            environment: {
              ...state.sections.environment,
              missedIds: [...state.sections.environment.missedIds],
            },
            role: { ...state.sections.role, missedIds: [...state.sections.role.missedIds] },
          };

          for (let index = 0; index < session.items.length; index += 1) {
            const item = session.items[index];
            const bucket = sections[item.section];
            const hit = item.answer != null && session.picks[index] === item.answer;
            if (item.answer == null) continue;
            bucket.missedIds = hit
              ? bucket.missedIds.filter((id) => id !== item.id)
              : bucket.missedIds.includes(item.id)
                ? bucket.missedIds
                : [...bucket.missedIds, item.id].slice(-30);
          }

          let freshGate = false;
          let freshMastery = false;
          if (session.section !== "mix") {
            const bucket = sections[session.section];
            if (session.mode === "full" || session.mode === "retest" || session.mode === "drill") {
              bucket.attempts += 1;
            }
            if (session.mode === "full") {
              const better =
                bucket.bestFullPercent == null ||
                percent > bucket.bestFullPercent ||
                (percent === bucket.bestFullPercent &&
                  (bucket.bestFullCorrect == null || correct >= bucket.bestFullCorrect));
              if (better) {
                bucket.bestFullPercent = percent;
                bucket.bestFullCorrect = correct;
                bucket.bestFullTotal = total;
              }
              if (pass && !bucket.qualifyingFullAt) {
                bucket.qualifyingFullAt = now;
                freshGate = true;
              }
            }
            if (session.mode === "retest" && pass && bucket.qualifyingFullAt && !bucket.masteredAt) {
              bucket.masteredAt = now;
              freshMastery = true;
            }
          }

          const after = masteredCount(sections);
          const reward =
            freshMastery && after > before ? REWARDS.find((item) => item.need === after) : undefined;

          const milestones = [...state.milestones];
          let toast = state.toast;
          let questStage = state.questStage;
          let questDrinks = state.questDrinks;
          if (questPerfect) {
            questDrinks += 1;
            if (questStage < 6) questStage += 1;
            const upcoming = nextQuestStage(questStage);
            toast = {
              title: "Fun drink",
              detail:
                upcoming.limitMs == null
                  ? "Next run still has no clock."
                  : upcoming.fasterThanExam
                    ? `Next run is ${upcoming.label}. That is under the CCHT’s ${EXAM_QUEST_LABEL} for ${QUEST_COUNT} questions.`
                    : `Next run is ${upcoming.label}. The exam pace for ${QUEST_COUNT} questions is ${EXAM_QUEST_LABEL}.`,
            };
          }
          if (correct === total && total >= 8 && !milestones.includes("perfect") && session.mode !== "quest") {
            milestones.push("perfect");
            const milestone = milestoneById("perfect");
            if (milestone) toast = { title: milestone.title, detail: milestone.detail };
          }

          const attempt: Attempt = {
            id: `${now}-${Math.floor(Math.random() * 10000)}`,
            section: session.section,
            mode: session.mode,
            correct,
            total,
            percent,
            passed: pass,
            at: now,
          };

          return {
            sections,
            history: [attempt, ...state.history].slice(0, 40),
            totalAttempts: state.totalAttempts + 1,
            milestones,
            toast,
            questStage,
            questDrinks,
            reviewing: true,
            session: {
              ...session,
              finished: true,
              correct,
              freshGate,
              freshMastery,
              unlockedRewardId: reward?.id ?? null,
              questExpired: expired && !questPerfect,
              questDrink: questPerfect,
              questRemainingMs: expired ? 0 : session.questRemainingMs,
            },
          };
        }),
      freezeQuest: (leftMs) =>
        set((state) => {
          const session = state.session;
          if (!session || session.finished || session.questLimitMs == null) return state;
          return { session: { ...session, questRemainingMs: Math.max(0, leftMs) } };
        }),
      pause: () => set({ reviewing: false }),
      resume: () => set({ reviewing: true }),
      drop: () => set({ session: null, reviewing: false }),
      leaveResults: () => set({ session: null, reviewing: false }),
      reset: () =>
        set({
          sections: blankSections(),
          history: [],
          session: null,
          reviewing: false,
          totalAttempts: 0,
          dinnerCall: null,
          dinnerSpins: 0,
          streak: 0,
          bestStreak: 0,
          answered: 0,
          correctTotal: 0,
          dayStreak: 0,
          lastStudyDay: null,
          milestones: [],
          questStage: 0,
          questDrinks: 0,
          toast: null,
        }),
      flipDinner: () =>
        set((state) => {
          if (masteredCount(state.sections) < 4) return state;
          const call: DinnerCall = Math.random() < 0.5 ? "heads" : "tails";
          const turns = 4 + Math.floor(Math.random() * 2);
          return { dinnerCall: call, dinnerSpins: state.dinnerSpins + turns };
        }),
      dismissToast: () => set({ toast: null }),
      toggleSound: () => set((state) => ({ soundOn: !state.soundOn })),
      toggleHaptic: () => set((state) => ({ hapticOn: !state.hapticOn })),
      noteAccess: (signedIn, banks) => set({ accountSignedIn: signedIn, banks }),
      adoptRemote: (payload: string) => {
        let remote: {
          savedAt?: number;
          sections?: CchtState["sections"];
          history?: CchtState["history"];
          totalAttempts?: number;
          dinnerCall?: CchtState["dinnerCall"];
          dinnerSpins?: number;
          streak?: number;
          bestStreak?: number;
          answered?: number;
          correctTotal?: number;
          dayStreak?: number;
          lastStudyDay?: string | null;
          milestones?: string[];
          questStage?: number;
          questDrinks?: number;
          session?: Session | null;
          reviewing?: boolean;
        };
        try {
          remote = JSON.parse(payload) as typeof remote;
        } catch {
          return "ignore" as const;
        }
        if (!remote || typeof remote.savedAt !== "number" || !remote.sections) return "ignore" as const;
        if (remote.savedAt <= get().savedAt) return "local" as const;
        set({
          sections: remote.sections,
          history: remote.history ?? [],
          totalAttempts: remote.totalAttempts ?? 0,
          dinnerCall: remote.dinnerCall ?? null,
          dinnerSpins: remote.dinnerSpins ?? 0,
          streak: remote.streak ?? 0,
          bestStreak: remote.bestStreak ?? 0,
          answered: remote.answered ?? 0,
          correctTotal: remote.correctTotal ?? 0,
          dayStreak: remote.dayStreak ?? 0,
          lastStudyDay: remote.lastStudyDay ?? null,
          milestones: Array.isArray(remote.milestones) ? remote.milestones : [],
          questStage: typeof remote.questStage === "number" ? remote.questStage : get().questStage,
          questDrinks: typeof remote.questDrinks === "number" ? remote.questDrinks : get().questDrinks,
          session: remote.session ?? null,
          reviewing: Boolean(remote.reviewing),
          savedAt: remote.savedAt,
        });
        return "remote" as const;
      },
    }),
    {
      name: "ccht-mastery-v1",
      version: 3,
      skipHydration: true,
      migrate: (persisted) => {
        const saved = { ...(persisted as Record<string, unknown> | null) };
        delete saved.scareEnabled;
        return saved as CchtState;
      },
      partialize: (state) => ({
        sections: state.sections,
        history: state.history,
        session: state.session,
        reviewing: state.reviewing,
        dinnerCall: state.dinnerCall,
        dinnerSpins: state.dinnerSpins,
        totalAttempts: state.totalAttempts,
        savedAt: state.savedAt,
        streak: state.streak,
        bestStreak: state.bestStreak,
        answered: state.answered,
        correctTotal: state.correctTotal,
        dayStreak: state.dayStreak,
        lastStudyDay: state.lastStudyDay,
        milestones: state.milestones,
        questStage: state.questStage,
        questDrinks: state.questDrinks,
        soundOn: state.soundOn,
        hapticOn: state.hapticOn,
      }),
      storage: createJSONStorage(() =>
        typeof window === "undefined" ? memoryStorage() : window.localStorage,
      ),
    },
  ),
);

let progressTimer: ReturnType<typeof setTimeout> | undefined;
useCcht.subscribe((state, prev) => {
  if (!state.accountSignedIn) return;
  const changed =
    state.sections !== prev.sections ||
    state.history !== prev.history ||
    state.session !== prev.session ||
    state.totalAttempts !== prev.totalAttempts ||
    state.dinnerCall !== prev.dinnerCall ||
    state.dinnerSpins !== prev.dinnerSpins ||
    state.streak !== prev.streak ||
    state.answered !== prev.answered ||
    state.milestones !== prev.milestones ||
    state.questStage !== prev.questStage ||
    state.questDrinks !== prev.questDrinks ||
    state.dayStreak !== prev.dayStreak ||
    state.reviewing !== prev.reviewing;
  if (!changed && state.savedAt === prev.savedAt) return;
  if (changed && state.savedAt === prev.savedAt) {
    useCcht.setState({ savedAt: Date.now() });
    return;
  }
  if (progressTimer) clearTimeout(progressTimer);
  progressTimer = setTimeout(() => {
    const snap = useCcht.getState();
    const payload = JSON.stringify({
      savedAt: snap.savedAt,
      sections: snap.sections,
      history: snap.history,
      totalAttempts: snap.totalAttempts,
      dinnerCall: snap.dinnerCall,
      dinnerSpins: snap.dinnerSpins,
      streak: snap.streak,
      bestStreak: snap.bestStreak,
      answered: snap.answered,
      correctTotal: snap.correctTotal,
      dayStreak: snap.dayStreak,
      lastStudyDay: snap.lastStudyDay,
      milestones: snap.milestones,
      questStage: snap.questStage,
      questDrinks: snap.questDrinks,
      session: snap.session,
      reviewing: snap.reviewing,
    });
    void saveProgress({ data: payload }).catch(() => {});
  }, 500);
});

import {
  DINNER_CALLS,
  dashLine,
  masteredCount,
  MILESTONES,
  neededCorrect,
  nextMilestone,
  nextQuestStage,
  QUEST_COUNT,
  EXAM_QUEST_LABEL,
  nextUp,
  REWARDS,
  SECTION_META,
  SECTION_ORDER,
  statusLabel,
} from "@/lib/ccht/sections";
import { useCcht } from "@/lib/ccht/store";
import { primeAudio } from "@/lib/ccht/feedback";
import type { Mode, SectionId } from "@/lib/ccht/types";
import { cn } from "@/lib/cn";
import { UserButton } from "@/lib/auth/gates";
import {
  BookOpen,
  ClipboardList,
  CupSoda,
  Gauge,
  HeartPulse,
  IceCreamCone,
  ShieldCheck,
  UtensilsCrossed,
} from "lucide-react";
import { useState } from "react";
import { CoinFlip } from "./coin";

const ICONS = {
  clinical: HeartPulse,
  technical: Gauge,
  environment: ShieldCheck,
  role: ClipboardList,
} as const;

const REWARD_ICONS = {
  drink: CupSoda,
  dinner: UtensilsCrossed,
  ice: IceCreamCone,
  books: BookOpen,
} as const;

function modeName(mode: Mode): string {
  if (mode === "full") return "full pass";
  if (mode === "retest") return "retest";
  if (mode === "drill") return "missed-item drill";
  if (mode === "quest") return "drink run";
  return "random mix";
}

export function Dashboard() {
  const sections = useCcht((state) => state.sections);
  const session = useCcht((state) => state.session);
  const history = useCcht((state) => state.history);
  const totalAttempts = useCcht((state) => state.totalAttempts);
  const dinnerCall = useCcht((state) => state.dinnerCall);
  const accountSignedIn = useCcht((state) => state.accountSignedIn);
  const startError = useCcht((state) => state.startError);
  const start = useCcht((state) => state.start);
  const resume = useCcht((state) => state.resume);
  const drop = useCcht((state) => state.drop);
  const reset = useCcht((state) => state.reset);
  const streak = useCcht((state) => state.streak);
  const bestStreak = useCcht((state) => state.bestStreak);
  const answered = useCcht((state) => state.answered);
  const correctTotal = useCcht((state) => state.correctTotal);
  const dayStreak = useCcht((state) => state.dayStreak);
  const milestones = useCcht((state) => state.milestones);
  const soundOn = useCcht((state) => state.soundOn);
  const hapticOn = useCcht((state) => state.hapticOn);
  const toggleSound = useCcht((state) => state.toggleSound);
  const toggleHaptic = useCcht((state) => state.toggleHaptic);
  const questStage = useCcht((state) => state.questStage);
  const questDrinks = useCcht((state) => state.questDrinks);

  const [pending, setPending] = useState<{ section: SectionId | "mix"; mode: Mode } | null>(null);
  const [confirmReset, setConfirmReset] = useState(false);
  const [confirmDrop, setConfirmDrop] = useState(false);

  const mastered = masteredCount(sections);
  const up = nextUp(sections);
  const paused = session && !session.finished ? session : null;
  const last = history[0];
  const lifetime = answered === 0 ? null : Math.round((correctTotal / answered) * 100);
  const coming = nextMilestone({
    streak,
    bestStreak,
    answered,
    correctTotal,
    dayStreak,
    lastStudyDay: null,
    milestones,
  });
  const earned = MILESTONES.filter((item) => milestones.includes(item.id));

  function requestStart(section: SectionId | "mix", mode: Mode) {
    primeAudio();
    if (paused) setPending({ section, mode });
    else start(section, mode);
  }

  const continueLabel = !up
    ? "Run a random mix"
    : up.mode === "retest"
      ? `Take the ${SECTION_META[up.section].title} retest`
      : sections[up.section].attempts > 0
        ? `Another ${SECTION_META[up.section].title} full pass`
        : `Start ${SECTION_META[up.section].title}`;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-3xl flex-col px-4 pt-5 pb-36">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-sm font-semibold tracking-widest text-primary uppercase">Payton’s trainer</p>
          <h1 className="mt-1 font-serif text-5xl text-balance text-ink">CCHT</h1>
        </div>
        {accountSignedIn ? <UserButton /> : null}
      </div>
      <p className="mt-2 text-lg text-muted">
        Full pass, then a shorter retest. 85%, rounded up.
      </p>

      <section className="mt-5 grid grid-cols-3 gap-2" aria-label="Progress">
        <div className="rounded-2xl border border-line bg-surface px-3 py-3">
          <p className="text-sm font-semibold text-muted">In a row</p>
          <p className="mt-1 font-serif text-3xl text-ink tabular-nums">{streak}</p>
          <p className="text-sm text-muted tabular-nums">Best {bestStreak}</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface px-3 py-3">
          <p className="text-sm font-semibold text-muted">Days</p>
          <p className="mt-1 font-serif text-3xl text-ink tabular-nums">{dayStreak}</p>
          <p className="text-sm text-muted">In a row</p>
        </div>
        <div className="rounded-2xl border border-line bg-surface px-3 py-3">
          <p className="text-sm font-semibold text-muted">Checked</p>
          <p className="mt-1 font-serif text-3xl text-ink tabular-nums">{answered}</p>
          <p className="text-sm text-muted tabular-nums">{lifetime == null ? "No score yet" : `${lifetime}% right`}</p>
        </div>
      </section>
      {coming ? (
        <p className="mt-3 text-lg text-ink">
          Next mark: {coming.title}. <span className="text-muted tabular-nums">{coming.line}.</span>
        </p>
      ) : earned.length > 0 ? (
        <p className="mt-3 text-lg text-muted">Every listed mark is already on the board.</p>
      ) : null}
      {earned.length > 0 ? (
        <ul className="mt-2 flex gap-2 overflow-x-auto pb-1" aria-label="Milestones">
          {earned.map((item) => (
            <li
              key={item.id}
              className="shrink-0 rounded-full bg-primary-soft px-3 py-2 text-base font-semibold text-ink"
            >
              {item.title}
            </li>
          ))}
        </ul>
      ) : null}

      <section className="mt-5" aria-label="Rewards">
        <div className="flex items-baseline justify-between gap-3">
          <h2 className="text-base font-semibold text-muted">Rewards</h2>
          <p className="text-base text-ink tabular-nums">
            {mastered} of 4 · {totalAttempts} finished
          </p>
        </div>
        <ul className="mt-2 flex gap-2 overflow-x-auto pb-1">
          {REWARDS.map((reward) => {
            const unlocked = mastered >= reward.need;
            const Icon = REWARD_ICONS[reward.id];
            const place =
              reward.id === "dinner" && dinnerCall ? DINNER_CALLS[dinnerCall].place : reward.place;
            return (
              <li
                key={reward.id}
                className={cn(
                  "flex min-w-40 shrink-0 items-center gap-2 rounded-2xl border px-3 py-3",
                  unlocked ? "border-accent bg-accent-soft" : "border-line bg-surface",
                )}
              >
                <Icon
                  className={cn("size-6 shrink-0", unlocked ? "text-accent" : "text-muted")}
                  aria-hidden
                />
                <span className="min-w-0">
                  <span className={cn("block text-base font-semibold", unlocked ? "text-ink" : "text-muted")}>
                    {reward.title}
                  </span>
                  <span className="block truncate text-sm text-muted">
                    {unlocked ? place : `${reward.need} of 4`}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        {mastered >= 4 ? (
          <div className="mt-3 rounded-2xl border border-accent bg-accent-soft p-4">
            <p className="font-serif text-3xl text-ink">Flip for dinner.</p>
            <CoinFlip />
          </div>
        ) : null}
      </section>

      {paused ? (
        <p className="mt-4 text-base text-muted tabular-nums">
          {paused.section === "mix" ? "Random mix" : SECTION_META[paused.section].title}{" "}
          {modeName(paused.mode)} is open · question {paused.cursor + 1} of {paused.items.length}.{" "}
          {accountSignedIn ? "Saved with this sign-in." : "Saved on this device."}
        </p>
      ) : null}
      {startError ? <p className="mt-3 text-base text-accent">{startError}</p> : null}
      {last ? (
        <p className="mt-3 text-base text-muted tabular-nums">
          Last finish: {last.section === "mix" ? "Mix" : SECTION_META[last.section].title}{" "}
          {modeName(last.mode)} · {last.percent}%
        </p>
      ) : null}

      <div className="mt-5 grid gap-3">
        {SECTION_ORDER.map((id) => {
          const meta = SECTION_META[id];
          const state = sections[id];
          const Icon = ICONS[id];
          const label =
            paused?.section === id && !state.masteredAt && !state.qualifyingFullAt
              ? "In progress"
              : statusLabel(state);
          const primaryMode: Mode = state.masteredAt
            ? "full"
            : state.qualifyingFullAt
              ? "retest"
              : "full";
          const primaryText = state.masteredAt
            ? "Practice a full pass"
            : state.qualifyingFullAt
              ? "Take the retest"
              : state.attempts > 0
                ? "Another full pass"
                : "Start a full pass";
          const isNext = up?.section === id;
          return (
            <article
              key={id}
              className={cn(
                "rounded-2xl border bg-surface p-4",
                isNext ? "border-primary" : "border-line",
              )}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full bg-primary-soft text-primary">
                    <Icon className="size-6" aria-hidden />
                  </span>
                  <div className="min-w-0">
                    <h2 className="font-serif text-3xl text-ink">{meta.title}</h2>
                    <p className="text-base text-muted">{meta.weight}</p>
                  </div>
                </div>
                <span
                  className={cn(
                    "shrink-0 rounded-full px-3 py-1.5 text-sm font-semibold",
                    state.masteredAt
                      ? "bg-primary text-primary-ink"
                      : state.qualifyingFullAt
                        ? "bg-accent-soft text-accent"
                        : "bg-bg text-muted",
                  )}
                >
                  {label}
                </span>
              </div>
              <FullPassMeter
                total={meta.full}
                state={state}
                live={
                  paused && paused.section === id && paused.mode === "full"
                    ? {
                        answered: paused.picks.filter((pick) => pick != null).length,
                        correct: paused.items.filter(
                          (item, index) => item.answer != null && paused.picks[index] === item.answer,
                        ).length,
                        total: paused.items.length,
                      }
                    : null
                }
              />
              <button
                type="button"
                onClick={() => requestStart(id, primaryMode)}
                className="mt-3 flex min-h-14 w-full items-center justify-center rounded-2xl border border-line bg-bg px-4 text-lg font-semibold text-ink"
              >
                {primaryText}
              </button>
              {state.missedIds.length > 0 || state.masteredAt || (state.qualifyingFullAt && !state.masteredAt) ? (
                <div className="mt-1 flex flex-wrap gap-x-3">
                  {state.qualifyingFullAt && !state.masteredAt ? (
                    <button
                      type="button"
                      onClick={() => requestStart(id, "full")}
                      className="min-h-12 text-base font-semibold text-muted"
                    >
                      Another full pass
                    </button>
                  ) : null}
                  {state.masteredAt ? (
                    <button
                      type="button"
                      onClick={() => requestStart(id, "retest")}
                      className="min-h-12 text-base font-semibold text-muted"
                    >
                      Retest
                    </button>
                  ) : null}
                  {state.missedIds.length > 0 ? (
                    <button
                      type="button"
                      onClick={() => requestStart(id, "drill")}
                      className="min-h-12 text-base font-semibold text-muted"
                    >
                      Drill {Math.min(10, state.missedIds.length)}
                      {state.missedIds.length > 10 ? ` of ${state.missedIds.length}` : ""} misses
                    </button>
                  ) : null}
                </div>
              ) : null}
            </article>
          );
        })}
        <button
          type="button"
          onClick={() => requestStart("mix", "quest")}
          className="rounded-2xl border border-accent bg-accent-soft p-4 text-left"
        >
          <DrinkRun stage={questStage} drinks={questDrinks} />
        </button>
        <button
          type="button"
          onClick={() => requestStart("mix", "mix")}
          className="flex min-h-14 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink"
        >
          Random mix
        </button>
      </div>

      <footer className="mt-8 border-t border-line pt-5">
        <div className="flex gap-2">
          <button
            type="button"
            onClick={toggleSound}
            className="min-h-12 flex-1 rounded-2xl border border-line bg-surface text-base font-semibold text-ink"
            aria-pressed={soundOn}
          >
            Sound {soundOn ? "on" : "off"}
          </button>
          <button
            type="button"
            onClick={toggleHaptic}
            className="min-h-12 flex-1 rounded-2xl border border-line bg-surface text-base font-semibold text-ink"
            aria-pressed={hapticOn}
          >
            Buzz {hapticOn ? "on" : "off"}
          </button>
        </div>
        <p className="mt-4 text-base leading-relaxed text-muted">{dashLine(totalAttempts + mastered)}</p>

        <p className="mt-5 text-base leading-relaxed text-pretty text-muted">
          Built around the NNCC CCHT outline: clinical, technical, environment, role. Not an
          official NNCC exam. If your clinic’s procedure disagrees with a question, follow the
          clinic and the nurse’s order. Buzz uses the phone’s vibration. iPhones ignore that, so
          sound is the feedback there.
        </p>

        {confirmReset ? (
          <div className="mt-4 rounded-2xl border border-line bg-surface p-4">
            <p className="text-base text-ink">
              This wipes mastery, streaks, the dinner call, and any open set
              {accountSignedIn ? " saved with this sign-in." : " stored on this device."}
            </p>
            <div className="mt-3 grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  reset();
                  setConfirmReset(false);
                }}
                className="min-h-14 rounded-xl bg-accent text-lg font-semibold text-accent-ink"
              >
                Clear it
              </button>
              <button
                type="button"
                onClick={() => setConfirmReset(false)}
                className="min-h-14 rounded-xl border border-line text-lg font-semibold text-ink"
              >
                Keep it
              </button>
            </div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setConfirmReset(true)}
            className="mt-4 min-h-12 text-base font-semibold text-muted"
          >
            {accountSignedIn ? "Clear progress for this sign-in" : "Clear progress on this device"}
          </button>
        )}
      </footer>

      {pending || confirmDrop || confirmReset ? null : (
        <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 px-4 pt-3 backdrop-blur-sm pb-[max(0.75rem,env(safe-area-inset-bottom))]">
          <div className="mx-auto flex w-full max-w-3xl gap-2">
            {paused ? (
              <>
                <button
                  type="button"
                  onClick={resume}
                  className="flex min-h-16 flex-1 items-center justify-center rounded-2xl bg-primary px-4 text-xl font-semibold text-primary-ink"
                >
                  Resume
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDrop(true)}
                  className="flex min-h-16 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink"
                >
                  Drop
                </button>
              </>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (!up) requestStart("mix", "mix");
                  else requestStart(up.section, up.mode);
                }}
                className="flex min-h-16 w-full items-center justify-center rounded-2xl bg-primary px-4 text-xl font-semibold text-primary-ink"
              >
                {continueLabel}
              </button>
            )}
          </div>
        </div>
      )}
      {confirmDrop ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface px-4 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <p className="text-lg text-ink">Drop the open set? It will not count.</p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                drop();
                setConfirmDrop(false);
              }}
              className="min-h-14 rounded-xl bg-ink text-lg font-semibold text-bg"
            >
              Drop it
            </button>
            <button
              type="button"
              onClick={() => setConfirmDrop(false)}
              className="min-h-14 rounded-xl border border-line text-lg font-semibold text-ink"
            >
              Keep going
            </button>
          </div>
        </div>
      ) : null}

      {pending ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-surface px-4 pt-4 pb-6">
          <p className="text-lg text-ink">
            Starting a new set drops the one that’s open. It will not count.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => {
                start(pending.section, pending.mode);
                setPending(null);
              }}
              className="min-h-14 rounded-xl bg-ink text-lg font-semibold text-bg"
            >
              Drop and start
            </button>
            <button
              type="button"
              onClick={() => setPending(null)}
              className="min-h-14 rounded-xl border border-line text-lg font-semibold text-ink"
            >
              Stay here
            </button>
          </div>
        </div>
      ) : null}
    </main>
  );
}

function FullPassMeter({
  total,
  state,
  live,
}: {
  total: number;
  state: {
    masteredAt: number | null;
    qualifyingFullAt: number | null;
    bestFullPercent: number | null;
    bestFullCorrect?: number | null;
    bestFullTotal?: number | null;
  };
  live: { answered: number; correct: number; total: number } | null;
}) {
  const gate = neededCorrect(live?.total ?? total);
  const length = live?.total ?? total;
  let line = `Full pass is ${length} questions. The gate is ${gate} correct.`;
  let width = 0;
  if (state.masteredAt) {
    line = "Full pass is done. This section is mastered.";
    width = 100;
  } else if (live) {
    const left = Math.max(0, live.total - live.answered);
    const need = neededCorrect(live.total);
    const short = Math.max(0, need - live.correct);
    line =
      short === 0
        ? `${live.correct} correct in this full pass. The gate is ${need}. ${left} still to answer.`
        : `${live.correct} correct so far. Gate is ${need}. ${short} more needed, and ${left} left to answer.`;
    width = need === 0 ? 0 : Math.min(100, (live.correct / need) * 100);
  } else if (state.qualifyingFullAt) {
    line = `Full pass cleared. The gate was ${gate} of ${length}. The retest is what’s left.`;
    width = 100;
  } else if (state.bestFullCorrect != null && state.bestFullTotal) {
    const need = neededCorrect(state.bestFullTotal);
    const short = Math.max(0, need - state.bestFullCorrect);
    line =
      short === 0
        ? `Best full pass: ${state.bestFullCorrect} of ${state.bestFullTotal}. That meets the gate.`
        : `Best full pass: ${state.bestFullCorrect} of ${state.bestFullTotal}. Gate is ${need}. ${short} short.`;
    width = Math.min(100, (state.bestFullCorrect / need) * 100);
  } else if (state.bestFullPercent != null) {
    line = `Best full pass: ${state.bestFullPercent}%. Gate is ${gate} of ${length}.`;
    width = Math.min(100, (state.bestFullPercent / 85) * 100);
  }
  return (
    <div className="mt-3">
      <div className="h-2 overflow-hidden rounded-full bg-line" aria-hidden>
        <div className="h-full bg-primary" style={{ width: `${width}%` }} />
      </div>
      <p className="mt-2 text-base leading-snug text-ink">{line}</p>
    </div>
  );
}

function DrinkRun({ stage, drinks }: { stage: number; drinks: number }) {
  const next = nextQuestStage(stage);
  const beaten = stage >= 6;
  return (
    <>
      <span className="block font-serif text-3xl text-ink">Drink run</span>
      <span className="mt-1 block text-lg leading-snug text-ink">
        {QUEST_COUNT} questions. All {QUEST_COUNT}.{" "}
        {next.limitMs == null
          ? "This first one has no clock."
          : beaten
            ? `Clock is ${next.label}, under the CCHT’s ${EXAM_QUEST_LABEL}.`
            : `Clock is ${next.label}. The CCHT pace for ${QUEST_COUNT} questions is ${EXAM_QUEST_LABEL}.`}
      </span>
      <span className="mt-1 block text-base text-muted">
        {drinks === 0 ? "No extra drinks yet." : `${drinks} extra fun drink${drinks === 1 ? "" : "s"}.`}{" "}
        {beaten
          ? "A perfect run still pays. The clock stays faster than the exam."
          : "A perfect run pays a drink, then the next clock gets tighter."}
      </span>
    </>
  );
}

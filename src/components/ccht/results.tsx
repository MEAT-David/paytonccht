import {
  masteryFlavor,
  neededCorrect,
  passLine,
  REWARDS,
  SECTION_META,
} from "@/lib/ccht/sections";
import { useCcht } from "@/lib/ccht/store";
import type { Mode, SectionId } from "@/lib/ccht/types";
import { CoinFlip } from "./coin";

function modeLabel(mode: Mode): string {
  if (mode === "full") return "Full pass";
  if (mode === "retest") return "Retest";
  if (mode === "drill") return "Missed-item drill";
  if (mode === "quest") return "Drink run";
  return "Random mix";
}

function conceptLabel(concept: string): string {
  return concept.replaceAll("-", " ");
}

export function Results() {
  const session = useCcht((state) => state.session);
  const sections = useCcht((state) => state.sections);
  const leaveResults = useCcht((state) => state.leaveResults);
  const start = useCcht((state) => state.start);
  const startError = useCcht((state) => state.startError);
  const streak = useCcht((state) => state.streak);
  const bestStreak = useCcht((state) => state.bestStreak);

  if (!session?.finished) return null;

  const total = session.items.length;
  const correct = session.correct;
  const percent = total === 0 ? 0 : Math.round((correct / total) * 100);
  const need = neededCorrect(total);
  const quest = session.mode === "quest";
  const passed = quest ? correct === total && !session.questExpired : correct >= need;
  const section = session.section;
  const reward = REWARDS.find((item) => item.id === session.unlockedRewardId);
  const missed = [
    ...new Set(
      session.items
        .filter((item, index) => item.stem && session.picks[index] !== item.answer)
        .map((item) => item.concept)
        .filter((concept): concept is string => Boolean(concept)),
    ),
  ];

  let headline = passed ? "Cleared this set." : "Under the line.";
  let detail = `This set needs ${passLine(total)}. The rule is still 85%, rounded up.`;
  if (quest && session.questDrink) {
    headline = "Fun drink.";
    detail = session.questLimitMs
      ? `${total} of ${total}, inside the clock. The next run is tighter. Swig or Dutch Bros. This one is extra. It does not come off the section ladder.`
      : `${total} of ${total}, and that one had no clock. The next run gets a clock. Swig or Dutch Bros.`;
  } else if (quest && session.questExpired) {
    headline = "The clock won.";
    detail = `A drink needs all ${total}, and it needs them before the clock hits zero. This stage does not move.`;
  } else if (quest) {
    headline = "Not a drink.";
    detail = `The bar on a drink run is ${total} of ${total}. Anything less stays on this clock.`;
  } else if (session.mode === "mix" || session.mode === "drill") {
    headline = passed ? "Cleared this set." : "Under the line.";
    detail =
      session.mode === "mix"
        ? "A mix does not move a section gate. It just tells you where you actually are."
        : "This drill does not open or close a gate. It only works the misses.";
  } else if (session.mode === "full" && passed && session.freshGate) {
    headline = "Full pass cleared.";
    detail = "The retest is open. Same section, shorter set, and the same 85% rule rounded up.";
  } else if (session.mode === "full" && passed && section !== "mix" && sections[section].masteredAt) {
    headline = "Full pass cleared.";
    detail = "Already mastered. A good pass does not get taken back.";
  } else if (session.mode === "full" && passed) {
    headline = "Full pass cleared.";
    detail = "The qualifying pass was already on the board. The retest is still the mastery gate.";
  } else if (session.mode === "full" && !passed) {
    detail = `No gate opened. This set needed ${passLine(total)}.`;
  } else if (session.mode === "retest" && session.freshMastery) {
    headline = "Section mastered.";
    detail =
      section === "mix" ? detail : masteryFlavor(section, countMastered(sections));
  } else if (session.mode === "retest" && passed) {
    headline = "Retest cleared.";
    detail = "The bar held. Mastery was already yours, or this pass did not need to open it.";
  } else if (session.mode === "retest" && !passed) {
    detail = "The retest stays open. The full pass you already earned is still good.";
  }

  const mastered = section !== "mix" && Boolean(sections[section].masteredAt);
  const canRetest = section !== "mix" && Boolean(sections[section].qualifyingFullAt);
  const title =
    session.mode === "quest" ? "Drink run" : section === "mix" ? "Random mix" : SECTION_META[section].title;

  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-6 pb-[max(1.5rem,env(safe-area-inset-bottom))]">
      <p className="text-lg font-semibold tracking-wide text-primary uppercase">
        {title} · {modeLabel(session.mode)}
      </p>
      <p className="mt-3 font-serif text-6xl text-ink tabular-nums">
        {quest ? `${correct}/${total}` : `${percent}%`}
      </p>
      <h1 className="mt-1 font-serif text-4xl text-balance text-ink">{headline}</h1>
      <p className="mt-2 text-xl text-ink tabular-nums">
        {quest
          ? `${correct} of ${total}. The bar was ${total}.`
          : `${correct} of ${total}. The bar was ${need}.`}
      </p>
      <p className="mt-2 text-lg leading-relaxed text-pretty text-muted">{detail}</p>
      <p className="mt-2 text-lg text-ink tabular-nums">
        In a row now: {streak}. Best: {bestStreak}.
      </p>

      {reward ? (
        <section className="mt-6 rounded-2xl border border-accent bg-accent-soft p-4">
          <p className="text-lg font-semibold tracking-wide text-accent uppercase">Reward unlocked</p>
          <h2 className="mt-1 font-serif text-2xl text-ink">{reward.title}</h2>
          {reward.id === "dinner" ? (
            <CoinFlip />
          ) : (
            <>
              <p className="mt-1 text-base text-ink">{reward.place}</p>
              <p className="mt-2 text-base leading-relaxed text-muted">{reward.note}</p>
            </>
          )}
        </section>
      ) : null}

      {missed.length > 0 ? (
        <section className="mt-6">
          <h2 className="text-lg font-semibold tracking-wide text-muted uppercase">Missed</h2>
          <ul className="mt-2 flex flex-wrap gap-2">
            {missed.slice(0, 8).map((concept) => (
              <li
                key={concept}
                className="rounded-full border border-line bg-surface px-3 py-1 text-base text-ink capitalize"
              >
                {conceptLabel(concept)}
              </li>
            ))}
          </ul>
        </section>
      ) : (
        <p className="mt-6 text-base text-muted">No misses in this set.</p>
      )}

      <div className="mt-8 grid gap-3">
        {startError ? <p className="text-lg text-accent">{startError}</p> : null}
        {quest ? (
          <button
            type="button"
            onClick={() => start("mix", "quest")}
            className="flex min-h-16 items-center justify-center rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink"
          >
            {session.questDrink ? "Next drink run" : "Try this drink run again"}
          </button>
        ) : null}
        {session.freshGate && section !== "mix" ? (
          <button
            type="button"
            onClick={() => start(section, "retest")}
            className="flex min-h-16 items-center justify-center rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink"
          >
            Take the retest
          </button>
        ) : null}
        {!passed && session.mode === "full" && section !== "mix" ? (
          <button
            type="button"
            onClick={() => start(section, "full")}
            className="flex min-h-16 items-center justify-center rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink"
          >
            Run another full pass
          </button>
        ) : null}
        {!passed && session.mode === "retest" && section !== "mix" ? (
          <button
            type="button"
            onClick={() => start(section, "retest")}
            className="flex min-h-16 items-center justify-center rounded-2xl bg-primary px-4 text-lg font-semibold text-primary-ink"
          >
            Retest again
          </button>
        ) : null}
        {section !== "mix" && sections[section].missedIds.length > 0 ? (
          <button
            type="button"
            onClick={() => start(section, "drill")}
            className="flex min-h-12 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink"
          >
            Drill the misses
          </button>
        ) : null}
        {mastered && session.mode !== "full" ? (
          <button
            type="button"
            onClick={() => start(section as SectionId, "full")}
            className="flex min-h-12 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink"
          >
            Practice a full pass
          </button>
        ) : null}
        {canRetest && mastered ? (
          <button
            type="button"
            onClick={() => start(section as SectionId, "retest")}
            className="flex min-h-12 items-center justify-center rounded-2xl border border-line bg-surface px-4 text-lg font-semibold text-ink"
          >
            Retest for the sake of it
          </button>
        ) : null}
        <button
          type="button"
          onClick={leaveResults}
          className="flex min-h-12 items-center justify-center rounded-2xl px-4 text-lg font-semibold text-muted"
        >
          Back to the board
        </button>
      </div>
    </main>
  );
}

function countMastered(sections: Record<SectionId, SectionStateSafe>): number {
  return Object.values(sections).filter((section) => section.masteredAt).length;
}

type SectionStateSafe = { masteredAt: number | null };

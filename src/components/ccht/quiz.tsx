import { SECTION_META, EXAM_QUEST_LABEL } from "@/lib/ccht/sections";
import { feedback, primeAudio } from "@/lib/ccht/feedback";
import { neededCorrect } from "@/lib/ccht/sections";
import { useCcht } from "@/lib/ccht/store";
import type { Mode } from "@/lib/ccht/types";
import { cn } from "@/lib/cn";
import { Tutor, primeTutorAudio } from "@/components/ccht/tutor";
import { useEffect, useRef, useState } from "react";

function formatClock(ms: number): string {
  const seconds = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  return `${minutes}:${rest.toString().padStart(2, "0")}`;
}

const CLOCK_KEY = "ccht-quest-clock";

function readClock(questKey: string): number | null {
  try {
    const raw = localStorage.getItem(CLOCK_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { questKey?: string; endsAt?: number };
    if (parsed.questKey !== questKey || typeof parsed.endsAt !== "number") return null;
    return parsed.endsAt;
  } catch {
    return null;
  }
}

function writeClock(questKey: string, endsAt: number): void {
  try {
    localStorage.setItem(CLOCK_KEY, JSON.stringify({ questKey, endsAt }));
  } catch {
    /* private mode */
  }
}

function clearClock(): void {
  try {
    localStorage.removeItem(CLOCK_KEY);
  } catch {
    /* private mode */
  }
}

const LETTERS = ["A", "B", "C", "D"] as const;

function modeLabel(mode: Mode): string {
  if (mode === "full") return "Full pass";
  if (mode === "retest") return "Retest";
  if (mode === "drill") return "Missed items";
  if (mode === "quest") return "Drink run";
  return "Random mix";
}

export function Quiz() {
  const session = useCcht((state) => state.session);
  const pick = useCcht((state) => state.pick);
  const next = useCcht((state) => state.next);
  const finish = useCcht((state) => state.finish);
  const pause = useCcht((state) => state.pause);
  const freezeQuest = useCcht((state) => state.freezeQuest);
  const checkError = useCcht((state) => state.checkError);
  const streak = useCcht((state) => state.streak);
  const bestStreak = useCcht((state) => state.bestStreak);
  const toast = useCcht((state) => state.toast);
  const dismissToast = useCcht((state) => state.dismissToast);
  const soundOn = useCcht((state) => state.soundOn);
  const hapticOn = useCcht((state) => state.hapticOn);
  const soundRef = useRef(soundOn);
  const hapticRef = useRef(hapticOn);
  soundRef.current = soundOn;
  hapticRef.current = hapticOn;
  const heard = useRef<string | null>(null);
  const heardToast = useRef<string | null>(null);
  const booted = useRef(false);

  const itemId = session && !session.finished ? session.items[session.cursor]?.id : null;
  const [tutorOpen, setTutorOpen] = useState(false);
  useEffect(() => {
    setTutorOpen(false);
  }, [itemId]);
  const revealedAnswer = session && !session.finished ? session.items[session.cursor]?.answer : undefined;
  const pickedNow = session && !session.finished ? session.picks[session.cursor] : null;

  useEffect(() => {
    const first = !booted.current;
    booted.current = true;
    if (!itemId || revealedAnswer == null || pickedNow == null) return;
    const key = `${itemId}:${pickedNow}`;
    if (first) {
      heard.current = key;
      return;
    }
    if (heard.current === key) return;
    heard.current = key;
    const hit = pickedNow === revealedAnswer;
    feedback(hit ? "correct" : "wrong", soundOn, hapticOn);
  }, [itemId, revealedAnswer, pickedNow, soundOn, hapticOn]);

  useEffect(() => {
    if (!toast) return;
    if (heardToast.current !== toast.title) {
      heardToast.current = toast.title;
      feedback("milestone", soundOn, hapticOn);
    }
    const timer = window.setTimeout(dismissToast, 4200);
    return () => window.clearTimeout(timer);
  }, [toast, soundOn, hapticOn, dismissToast]);

  const timed = Boolean(session && !session.finished && session.questLimitMs != null);
  const questLimit = session?.questLimitMs ?? null;
  const questKey = session?.items.map((item) => item.id).join(",") ?? "";
  const [leftMs, setLeftMs] = useState(session?.questRemainingMs ?? session?.questLimitMs ?? 0);
  const expiredOnce = useRef(false);

  useEffect(() => {
    if (!timed || questLimit == null || !session || session.finished) return;
    const storedEnds = readClock(questKey);
    const fromSession = Date.now() + (session.questRemainingMs ?? questLimit);
    const endsAt = storedEnds == null ? fromSession : Math.min(storedEnds, fromSession);
    writeClock(questKey, endsAt);
    expiredOnce.current = false;
    setLeftMs(Math.max(0, endsAt - Date.now()));
    const expire = () => {
      if (expiredOnce.current) return;
      expiredOnce.current = true;
      clearClock();
      feedback("miss", soundRef.current, hapticRef.current);
      finish(true);
    };
    const tick = window.setInterval(() => {
      const left = endsAt - Date.now();
      setLeftMs(Math.max(0, left));
      if (left <= 0) expire();
    }, 250);
    const remember = window.setInterval(() => writeClock(questKey, endsAt), 2000);
    const onHide = () => writeClock(questKey, endsAt);
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("pagehide", onHide);
    return () => {
      window.clearInterval(tick);
      window.clearInterval(remember);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("pagehide", onHide);
      if (!expiredOnce.current) {
        freezeQuest(Math.max(0, endsAt - Date.now()));
        clearClock();
      }
    };
  }, [timed, questLimit, questKey, finish, freezeQuest]);

  if (!session || session.finished) return null;
  const round = session;
  const item = round.items[round.cursor];
  if (!item?.stem) return null;
  const q = item;

  const picked = round.picks[round.cursor];
  const pending = picked != null && q.answer == null;
  const revealed = picked != null && q.answer != null;
  const last = round.cursor === round.items.length - 1;
  const title =
    round.mode === "quest"
      ? "Drink run"
      : round.section === "mix"
        ? "Random mix"
        : SECTION_META[round.section].title;
  const progress = ((round.cursor + (picked != null ? 1 : 0)) / round.items.length) * 100;

  function choose(index: number) {
    if (picked != null) return;
    primeAudio();
    pick(index);
  }

  function advance() {
    primeAudio();
    if (!last) {
      next();
      return;
    }
    const total = round.items.length;
    const correct = round.picks.filter((choice, index) => choice === round.items[index]?.answer).length;
    const cleared = round.mode === "quest" ? correct === total : correct >= neededCorrect(total);
    feedback(cleared ? "pass" : "miss", soundOn, hapticOn);
    finish();
  }

  return (
    <>
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-4 pb-32">
      <header className="flex items-center justify-between gap-3">
        <p className="text-base font-semibold text-primary">
          {title}
          <span className="font-normal text-muted"> · {modeLabel(round.mode)}</span>
        </p>
        <button
          type="button"
          onClick={pause}
          className="min-h-12 shrink-0 rounded-full px-3 text-base font-semibold text-muted"
        >
          Save and exit
        </button>
      </header>

      <div className="mt-3 flex items-center gap-3">
        <p className="shrink-0 text-base font-semibold text-ink tabular-nums">
          {round.cursor + 1} of {round.items.length}
        </p>
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-line" aria-hidden>
          <div className="h-full bg-primary" style={{ width: `${progress}%` }} />
        </div>
        <p className="shrink-0 text-base font-semibold text-ink tabular-nums">
          {streak > 0 ? `${streak} in a row` : `Best ${bestStreak}`}
        </p>
      </div>
      {timed ? (
        <p
          className={`mt-3 font-serif text-4xl tabular-nums ${leftMs <= 60_000 ? "text-accent" : "text-ink"}`}
          aria-live="polite"
        >
          {formatClock(leftMs)}
          <span className="ml-3 font-sans text-base font-semibold text-muted">
            {round.items.length} of {round.items.length}. The CCHT pace for this length is {EXAM_QUEST_LABEL}.
          </span>
        </p>
      ) : round.mode === "quest" ? (
        <p className="mt-3 text-lg text-muted">No clock on this one. Still {round.items.length} of {round.items.length}.</p>
      ) : round.mode === "full" ? (
        <p className="mt-3 text-lg text-ink tabular-nums">
          {round.items.filter((entry, index) => entry.answer != null && round.picks[index] === entry.answer).length}{" "}
          correct so far. This full pass needs {neededCorrect(round.items.length)} of {round.items.length}.
        </p>
      ) : null}

      {toast ? (
        <p className="mt-3 rounded-2xl bg-primary-soft px-4 py-3 text-lg leading-snug text-ink" role="status">
          <span className="font-semibold">{toast.title}.</span> {toast.detail}
        </p>
      ) : null}

      <h1 className="mt-5 text-[1.7rem] leading-snug font-semibold text-balance text-ink">{q.stem}</h1>

      <button
        type="button"
        onClick={() => {
          primeTutorAudio();
          primeAudio();
          setTutorOpen(true);
        }}
        className="mt-4 flex min-h-14 w-full items-center justify-center rounded-2xl border border-line bg-surface text-lg font-semibold text-primary"
      >
        Ask the tutor
      </button>

      <div className="mt-5 grid gap-3" role="group" aria-label="Answers">
        {item.order.map((choiceIndex, displayIndex) => {
          const isCorrect = choiceIndex === q.answer;
          const isPicked = picked === choiceIndex;
          const state = pending && isPicked
            ? "pending"
            : !revealed
              ? "idle"
              : isCorrect
                ? "correct"
                : isPicked
                  ? "wrong"
                  : "dim";
          return (
            <button
              key={choiceIndex}
              type="button"
              aria-disabled={picked != null}
              onClick={() => choose(choiceIndex)}
              className={cn(
                "flex min-h-20 items-start gap-3 rounded-2xl border px-4 py-4 text-left text-[1.2rem] leading-snug",
                state === "idle" && "border-line bg-surface text-ink",
                state === "pending" && "border-ink bg-surface text-ink",
                state === "correct" && "pop-correct border-primary bg-primary-soft text-ink",
                state === "wrong" && "shake-wrong border-accent bg-accent-soft text-ink",
                state === "dim" && "border-line bg-surface text-muted",
              )}
            >
              <span
                className={cn(
                  "mt-0.5 flex size-9 shrink-0 items-center justify-center rounded-full text-base font-semibold",
                  state === "correct" && "bg-primary text-primary-ink",
                  state === "wrong" && "bg-accent text-accent-ink",
                  state !== "correct" && state !== "wrong" && "bg-bg text-ink",
                )}
              >
                {LETTERS[displayIndex]}
              </span>
              <span>
                {revealed && isCorrect ? (
                  <span className="mb-1 block text-base font-semibold text-primary">Correct</span>
                ) : null}
                {revealed && isPicked && !isCorrect ? (
                  <span className="mb-1 block text-base font-semibold text-accent">Not this one</span>
                ) : null}
                {q.choices[choiceIndex]}
              </span>
            </button>
          );
        })}
      </div>

      {pending ? <p className="mt-4 text-lg text-muted">Checking that answer.</p> : null}
      {checkError ? <p className="mt-4 text-lg text-accent">{checkError}</p> : null}

      {revealed && q.explain ? (
        <section className="mt-5 rounded-2xl border border-line bg-surface p-4" aria-live="polite">
          <p className="text-[1.15rem] leading-relaxed text-pretty text-ink">{q.explain}</p>
          {q.closer ? <p className="mt-3 text-lg text-muted">{q.closer}</p> : null}
        </section>
      ) : null}

      <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg/95 px-4 pt-3 backdrop-blur-sm pb-[max(0.75rem,env(safe-area-inset-bottom))]">
        <div className="mx-auto w-full max-w-lg">
          {revealed ? (
            <button
              type="button"
              onClick={advance}
              className="flex min-h-16 w-full items-center justify-center rounded-2xl bg-primary px-4 text-xl font-semibold text-primary-ink"
            >
              {last ? "See the score" : "Next question"}
            </button>
          ) : (
            <p className="flex min-h-16 items-center justify-center text-lg font-semibold text-muted">
              {pending ? "Checking that answer." : "Tap one answer."}
            </p>
          )}
        </div>
      </div>
    </main>
    {tutorOpen ? (
      <Tutor
        key={q.id}
        questionId={q.id}
        order={item.order}
        picked={picked}
        revealed={revealed}
        stem={q.stem}
        choices={q.choices}
        answer={revealed && q.answer != null ? q.answer : null}
        mode={round.mode}
        setSection={round.section}
        index={round.cursor + 1}
        total={round.items.length}
        timed={timed}
        onClose={() => setTutorOpen(false)}
      />
    ) : null}
    </>
  );
}

import { Dashboard } from "@/components/ccht/dashboard";
import { Lock } from "@/components/ccht/lock";
import { Quiz } from "@/components/ccht/quiz";
import { Results } from "@/components/ccht/results";
import { accessCheck, claimBot, loadProgress, saveProgress } from "@/lib/ccht/api";
import { useCcht } from "@/lib/ccht/store";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";

export const Route = createFileRoute("/")({ component: Home });

function Home() {
  const [access, setAccess] = useState<"loading" | "ok" | "signed-out" | "denied">("loading");

  useEffect(() => {
    const pending = useCcht.persist.rehydrate();
    void Promise.resolve(pending).then(() => {
      const state = useCcht.getState();
      const session = state.session;
      if (!session) return;
      if (session.items.some((item) => !item.stem)) {
        state.drop();
        return;
      }
      const picks = session.picks.slice();
      let changed = false;
      const items = session.items.map((item, index) => {
        const unanswered = item.answer == null;
        if (picks[index] != null && unanswered) {
          picks[index] = null;
          changed = true;
          return item;
        }
        if (picks[index] == null && (item.answer != null || item.explain)) {
          changed = true;
          return { ...item, answer: undefined, explain: undefined, closer: undefined };
        }
        return item;
      });
      if (changed) {
        useCcht.setState({ session: { ...session, items, picks }, checkError: null });
      }
    });

    const key = new URLSearchParams(window.location.search).get("k");
    const run = key
      ? claimBot({ data: key }).then((result) => {
          const url = new URL(window.location.href);
          url.searchParams.delete("k");
          window.history.replaceState(null, "", `${url.pathname}${url.search}${url.hash}`);
          return result;
        })
      : accessCheck();

    let cancel = false;
    void run
      .then((result) => {
        if (cancel) return;
        if (result.status === "ok") {
          useCcht.getState().noteAccess(result.signedIn, result.banks);
          setAccess("ok");
          if (result.signedIn) {
            void loadProgress()
              .then((payload) => {
                const snap = useCcht.getState();
                if (!payload) {
                  const body = JSON.stringify({
                    savedAt: snap.savedAt || Date.now(),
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
                  return saveProgress({ data: body });
                }
                snap.adoptRemote(payload);
              })
              .catch(() => {});
          }
          return;
        }
        setAccess(result.status);
      })
      .catch(() => {
        if (!cancel) setAccess("signed-out");
      });
    return () => {
      cancel = true;
    };
  }, []);

  if (access === "loading") {
    return (
      <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col px-4 pt-6">
        <p className="text-xs font-semibold tracking-widest text-primary uppercase">Payton’s trainer</p>
        <h1 className="mt-2 font-serif text-4xl text-ink">CCHT Mastery</h1>
      </main>
    );
  }
  if (access === "signed-out") return <Lock />;
  if (access === "denied") return <Lock denied />;
  return <Ready />;
}

function Ready() {
  const session = useCcht((state) => state.session);
  const reviewing = useCcht((state) => state.reviewing);
  if (reviewing && session?.finished) return <Results />;
  if (reviewing && session && !session.finished) return <Quiz />;
  return <Dashboard />;
}

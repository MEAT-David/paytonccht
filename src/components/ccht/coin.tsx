import { DINNER_CALLS } from "@/lib/ccht/sections";
import { useCcht } from "@/lib/ccht/store";
import { useEffect, useState } from "react";

function usePrefersReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => setReduced(media.matches);
    apply();
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, []);
  return reduced;
}

export function CoinFlip() {
  const dinnerCall = useCcht((state) => state.dinnerCall);
  const spins = useCcht((state) => state.dinnerSpins);
  const flipDinner = useCcht((state) => state.flipDinner);
  const reduced = usePrefersReducedMotion();
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    if (!busy) return;
    const timer = window.setTimeout(() => setBusy(false), reduced ? 0 : 1200);
    return () => window.clearTimeout(timer);
  }, [busy, reduced, spins]);

  const rotation = spins * 360 + (dinnerCall === "tails" ? 180 : 0);
  const called = dinnerCall ? DINNER_CALLS[dinnerCall] : null;

  return (
    <div className="mt-4 flex flex-col items-center">
      <div className="coin-scene" aria-hidden>
        <div
          className={ready && !reduced ? "coin coin-spin" : "coin"}
          style={{ transform: `rotateY(${rotation}deg)` }}
        >
          <div className="coin-face">
            <span className="flex flex-col items-center px-3 text-center">
              {dinnerCall ? (
                <>
                  <span className="font-serif text-4xl leading-none">H</span>
                  <span className="mt-1 text-xs font-semibold tracking-wide uppercase">Red Robin</span>
                </>
              ) : (
                <span className="font-serif text-2xl">Flip</span>
              )}
            </span>
          </div>
          <div className="coin-face coin-face-tails">
            <span className="flex flex-col items-center px-3 text-center">
              {dinnerCall ? (
                <>
                  <span className="font-serif text-4xl leading-none">T</span>
                  <span className="mt-1 text-xs font-semibold tracking-wide uppercase">Shady Oak</span>
                </>
              ) : (
                <span className="font-serif text-2xl">Flip</span>
              )}
            </span>
          </div>
        </div>
      </div>
      <p className="mt-4 text-center font-serif text-2xl text-balance text-ink" aria-live="polite">
        {called ? called.line : "Not called yet."}
      </p>
      <p className="mt-1 text-center text-sm text-muted">
        Heads is Red Robin. Tails is Shady Oak’s BBQ.
      </p>
      <button
        type="button"
        onClick={() => {
          if (busy) return;
          if (!reduced) setBusy(true);
          flipDinner();
        }}
        disabled={busy}
        className="mt-4 flex min-h-12 items-center justify-center rounded-2xl bg-accent px-5 font-semibold text-accent-ink disabled:opacity-60"
      >
        {called ? "Flip again" : "Flip the coin"}
      </button>
    </div>
  );
}

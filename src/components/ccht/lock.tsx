import { signIn } from "@/lib/auth/client";
import { UserButton } from "@/lib/auth/gates";

export function Lock({ denied }: { denied?: boolean }) {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-lg flex-col justify-center px-4 py-16">
      <p className="text-sm font-semibold tracking-widest text-primary uppercase">Payton’s trainer</p>
      <h1 className="mt-2 font-serif text-5xl text-balance text-ink">CCHT Mastery</h1>
      {denied ? (
        <>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">
            This X account isn’t on the list. Use @David_M_TX_ or @payton_mckee.
          </p>
          <div className="mt-6">
            <UserButton />
          </div>
        </>
      ) : (
        <>
          <p className="mt-4 text-lg leading-relaxed text-pretty text-muted">
            David and Payton only. Sign in with X.
          </p>
          <button
            type="button"
            onClick={() => signIn("grok-x", { callbackURL: "/" })}
            className="mt-6 flex min-h-16 items-center justify-center rounded-2xl bg-ink px-4 text-lg font-semibold text-bg"
          >
            Continue with X
          </button>
        </>
      )}
    </main>
  );
}

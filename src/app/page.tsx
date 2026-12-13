const buttonStyles = {
  primary: "button button-primary",
  secondary: "button button-secondary",
  quiet: "button button-quiet",
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col">
      <section className="relative isolate flex flex-1 items-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 opacity-90"
          style={{ background: "var(--glow-hero)" }}
        />
        <div className="mx-auto w-full max-w-[1200px] px-5 py-20 min-[768px]:px-8 min-[768px]:py-24">
          <p className="mb-8 text-sm font-semibold tracking-[0.08em] text-forest">
            REUSABLE MATERIALS MARKETPLACE
          </p>
          <p className="mb-3 font-[family-name:var(--font-display)] text-2xl text-forest">
            Trash Better
          </p>
          <h1 className="max-w-[850px] font-[family-name:var(--font-display-source)] text-[clamp(44px,12vw,56px)] leading-[0.98] tracking-[-0.02em] text-ink min-[1024px]:text-[clamp(64px,7vw,92px)]">
            Your waste deserves a <em className="hero-accent">better destination.</em>
          </h1>
          <p className="mt-8 max-w-[480px] text-base leading-[1.6] text-slate min-[768px]:text-lg">
            List recyclable materials, discover what is available nearby, and help useful
            resources find their next destination.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-3">
            <button className={buttonStyles.primary} type="button">
              Primary button
            </button>
            <button className={buttonStyles.secondary} type="button">
              Secondary button
            </button>
            <button className={buttonStyles.quiet} type="button">
              Quiet button
            </button>
          </div>
          <p className="mt-5 text-sm text-muted">Foundation preview · buttons are visual samples</p>
        </div>
      </section>
      <footer className="bg-footer px-5 py-8 text-white min-[768px]:px-8">
        <div className="mx-auto max-w-[1200px]">
          <p className="font-[family-name:var(--font-display)] text-2xl">Trash Better</p>
          <p className="mt-2 text-sm text-white/75">Your waste deserves a better destination.</p>
        </div>
      </footer>
    </main>
  );
}

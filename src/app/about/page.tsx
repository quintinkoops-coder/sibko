import Link from "next/link";

export default function AboutUs() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#08090b] font-sans text-white selection:bg-cyan-300/30 selection:text-cyan-100">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_at_68%_0%,rgba(34,211,238,0.12),transparent_55%),radial-gradient(ellipse_at_10%_24%,rgba(92,109,255,0.12),transparent_42%)]" />
      <div className="pointer-events-none absolute inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(255,255,255,0.8)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.8)_1px,transparent_1px)] [background-size:72px_72px]" />

      <header className="relative z-50 border-b border-white/[0.08] bg-[#08090b]/80 px-6 py-4 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <img src="/new-sibko-logo-2026.svg?v=20260927" alt="SIBKO" className="h-7 w-auto" />
            <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-slate-400 sm:inline">SIBKO Software</span>
          </Link>
          <nav className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400 sm:gap-7 sm:text-[11px] sm:tracking-[0.18em]">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <Link href="/about" className="text-cyan-200">About</Link>
            <Link href="/#contact" className="transition hover:text-white">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-4xl px-6 pb-24 pt-16 md:pb-32 md:pt-24">
        <h1 className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-200 sm:text-sm">
          ABOUT SIBKO
        </h1>

        <div className="mt-8 space-y-6 text-base leading-8 text-slate-300 md:text-lg md:leading-9">
          <p>
            I&apos;m a mechanical design engineer with experience across manufacturing, product development and heavy industry. From aerospace and tensile membrane structures to mass produced injection moulded parts to factory layouts.
          </p>
          <p>
            Sibko was built from a simple observation: engineers spend too much time on repetitive work. Drawing creation, manufacturing preparation, modelling tasks and project documentation often consume hours that could be spent solving real engineering problems.
          </p>
          <p>
            My work focuses on improving engineering productivity through practical design, process improvement and targeted automation. Sometimes that means developing equipment or products. Sometimes it means streamlining workflows. And sometimes it means building software tools that eliminate repetitive tasks altogether.
          </p>
          <p>
            The goal is always the same: helping engineering teams achieve more with the resources they already have.
          </p>
        </div>
      </main>

      <footer className="relative z-10 border-t border-white/[0.08] px-6 py-8 text-xs text-slate-500">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p>SIBKO LIMITED — Engineering Productivity Software for SolidWorks Users</p>
          <p>© 2026 Sibko Limited. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

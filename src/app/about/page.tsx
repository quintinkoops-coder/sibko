import Link from "next/link";
import Image from "next/image";

export default function AboutUs() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-neutral-50 font-sans text-neutral-900 selection:bg-cyan-200 selection:text-cyan-950">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[620px] bg-[radial-gradient(ellipse_at_68%_0%,rgba(34,211,238,0.08),transparent_55%),radial-gradient(ellipse_at_10%_24%,rgba(92,109,255,0.07),transparent_42%)]" />

      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950 px-6 py-4 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6">
          <Link href="/" className="flex shrink-0 items-center gap-3">
            <img src="/new-sibko-logo-2026.svg?v=20260927" alt="SIBKO" className="h-7 w-auto" />
            <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-slate-400 sm:inline">SIBKO Limited</span>
          </Link>
          <nav className="flex items-center gap-4 text-[10px] font-medium uppercase tracking-[0.14em] text-slate-400 sm:gap-7 sm:text-[11px] sm:tracking-[0.18em]">
            <Link href="/" className="transition hover:text-white">Home</Link>
            <Link href="/about" className="text-cyan-200">About</Link>
            <Link href="/#contact" className="transition hover:text-white">Contact</Link>
          </nav>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-5xl px-6 pb-24 pt-16 md:pb-32 md:pt-24">
        <h1 className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-800 sm:text-sm">
          ABOUT SIBKO
        </h1>

        <div className="mt-8 grid grid-cols-1 items-start gap-8 md:grid-cols-[240px_minmax(0,1fr)] lg:grid-cols-[280px_minmax(0,1fr)] lg:gap-12">
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-neutral-200 bg-neutral-100">
            <Image
              src="/Profile%20photo.jpg"
              alt="Sibko profile"
              fill
              sizes="(max-width: 768px) 100vw, 280px"
              className="object-cover object-center"
            />
          </div>

          <div className="space-y-6 text-base leading-8 text-neutral-700 md:text-lg md:leading-9">
            <p>
              I&apos;m a mechanical design engineer with experience across aerospace, manufacturing, heavy industry and product development. My work has ranged from tensile membrane structures and injection-moulded products to industrial equipment and factory layouts.
            </p>
            <p>
              I started Sibko because I saw how much engineering time gets consumed by repetitive work. Creating drawings, preparing manufacturing information, modelling and managing documentation often take valuable time away from solving real engineering problems.
            </p>
            <p>
              Today, my work combines practical mechanical design, process improvement and targeted automation. Whether developing products and equipment, improving manufacturing processes or building tools that eliminate repetitive tasks, the aim is to help people achieve more with the resources they already have.
            </p>
            <p>
              But engineering productivity is only part of what matters to me.
            </p>
            <p>
              <strong>I believe good engineering isn&apos;t about creating more products. It&apos;s about creating better ones.</strong> Products that serve a genuine purpose, improve everyday life, use fewer resources and make a positive contribution to society and the environment.
            </p>
            <p>
              Achieving that often means challenging conventional thinking and questioning established design approaches, materials and manufacturing methods. I believe in simplifying designs, eliminating unnecessary material and choosing lower-impact, durable solutions that minimise waste and the need for replacement.
            </p>
            <p>
              Ultimately, my goal with Sibko is simple: <strong>to help create better products, better ways of working and a better world to live in.</strong>
            </p>
          </div>
        </div>
      </main>

      <footer className="relative z-10 border-t border-neutral-200 px-6 py-8 text-xs text-neutral-500">
        <div className="mx-auto flex max-w-6xl flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <p>SIBKO LIMITED — Engineering Productivity Software for SolidWorks Users</p>
          <p>© 2026 Sibko Limited. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

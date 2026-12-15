"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Play, CheckCircle2, X } from "lucide-react";
import Link from "next/link";

const featureList = [
  "In-situ models",
  "Weldments - (Coming Soon)",
  "Assemblies - (Coming Soon)",
  "Imported geometry - (With native dimensions)",
  "Legacy CAD files",
  "Poorly oriented models",
];

const workflowSteps = [
  "Select Face",
  "Run Macro",
  "Drawing Created",
  "Views Generated",
  "Dimensions Imported",
  "Dimensions Filtered",
  "Dimensions Arranged",
  "BOM Inserted",
  "Engineer Review",
];

const metrics = [
  ["90%", "Reduction in Drawing Time"],
  ["<60s", "Drawing Creation"],
  ["Standard Price NZD 499", "One-Time Purchase"],
  ["∞", "Lifetime Use"],
];

const upcomingProducts = [
  {
    title: "Mirrored Configuration Creator",
    description:
      "Automatically generate left-hand and right-hand configurations from existing models.",
  },
  {
    title: "Batch Exporter",
    description:
      "Export PDF, STEP, DXF and other formats across multiple files with a single click.",
  },
];

const previewVideos = [
  "/Drawing_automator_example_in-situ.mp4",
  "/Drawing_automator_example_aircraft_block_in-situ.mp4",
];

export default function MacroPage() {
  const [previewVideoIndex, setPreviewVideoIndex] = useState(0);
  const [demoVideoIndex, setDemoVideoIndex] = useState(0);
  const [isDemoOpen, setIsDemoOpen] = useState(false);
  const previewVideoRef = useRef<HTMLVideoElement>(null);
  const previewVideo = previewVideos[previewVideoIndex];
  const demoVideo = previewVideos[demoVideoIndex];

  useEffect(() => {
    const previewVideoElement = previewVideoRef.current;
    if (isDemoOpen) {
      previewVideoElement?.pause();

      const handleKeyDown = (event: KeyboardEvent) => {
        if (event.key === "Escape") setIsDemoOpen(false);
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => window.removeEventListener("keydown", handleKeyDown);
    }

    if (previewVideoElement) {
      void previewVideoElement.play().catch(() => {});
    }
  }, [isDemoOpen]);

  return (
    <main className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950 text-white">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <div className="text-sm font-medium tracking-[0.2em] text-slate-200 uppercase">
            Drawing Automator for Solidworks
          </div>
          <div className="flex items-center gap-3">
            <button className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-slate-100 backdrop-blur-xl transition hover:bg-white/10">
              Standard Price NZD 499 (EARLY ACCESS)
            </button>
            <Link
              href="/"
              className="rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-slate-100 backdrop-blur-xl transition hover:border-cyan-200/30 hover:bg-white/10 hover:text-cyan-100"
            >
              SIBKO Home
            </Link>
          </div>
        </nav>
      </header>
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(99,102,241,0.08),transparent_25%),radial-gradient(circle_at_bottom_right,_rgba(34,211,238,0.06),transparent_30%)]" />

        <section className="relative z-20 mx-auto max-w-6xl px-6 pb-20 pt-10 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="mx-auto max-w-4xl text-center"
          >
            <div className="inline-flex items-center rounded-full border border-cyan-700/20 bg-cyan-50 px-4 py-2 text-xs font-medium uppercase tracking-[0.18em] text-cyan-800">
              Engineering Productivity Software
            </div>

            <h1 className="mt-8 text-4xl font-semibold tracking-[-0.06em] text-neutral-950 md:text-6xl xl:text-7xl">
              Create Complete
              <span className="mt-2 block bg-gradient-to-r from-neutral-900 via-cyan-700 to-indigo-600 bg-clip-text text-transparent">
                First-Pass Drawings
              </span>
              <span className="mt-2 block text-3xl md:text-5xl">From Any Face</span>
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-neutral-700">
              Automatically generate views, filtered dimensions and BOMs for parts and assemblies in under 60 seconds.
            </p>

            <p className="mx-auto mt-3 max-w-2xl text-sm text-neutral-600">
              Works even when your model isn&apos;t aligned to Front, Top and Right planes.
            </p>

            <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/macro/request-download" className="group inline-flex items-center gap-3 rounded-2xl bg-cyan-800 px-7 py-4 text-sm font-semibold text-white transition hover:scale-[1.01] hover:bg-cyan-900">
                Request Download – Standard Price NZD 499 (EARLY ACCESS)
                <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
              </Link>

              <button
                onClick={() => {
                  setDemoVideoIndex(0);
                  setIsDemoOpen(true);
                }}
                className="inline-flex items-center gap-3 rounded-2xl border border-neutral-300 bg-white px-7 py-4 text-sm font-semibold text-neutral-800 transition hover:border-cyan-700 hover:bg-cyan-50"
              >
                <Play size={18} />
                Watch Demo
              </button>
            </div>

          </motion.div>
        </section>

        <section className="relative z-20 mx-auto max-w-6xl px-6 py-12">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] border border-neutral-200 bg-white p-8 shadow-sm md:p-12"
          >
            <div className="mx-auto max-w-4xl">
              <div>
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-800">Founding User Offer</p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-neutral-900 md:text-4xl">
                  Help shape the future of Drawing Automator
                </h2>
                <p className="mt-5 text-lg leading-relaxed text-neutral-700">
                  As a Founding User, you&apos;ll receive a <strong className="font-semibold text-neutral-900">complimentary lifetime licence</strong> in exchange for real-world testing, feedback, bug reports and, if you&apos;re satisfied with the software, an optional testimonial.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                  Your feedback will directly influence future development, including upcoming support for weldments, assemblies and enhanced ballooning. Founding User licences are limited to the first 25 users.
                </p>
              </div>

              <div className="mt-10 border-t border-neutral-200 pt-8">
                <p className="text-xs uppercase tracking-[0.25em] text-cyan-800">Why a Perpetual Licence?</p>
                <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                  This software is offered as a perpetual licence because I believe software should earn future sales through genuine improvements, not ongoing access fees. The version you receive is yours to use indefinitely, while future upgrades remain entirely optional.
                </p>
                <p className="mt-4 text-lg leading-relaxed text-neutral-700">
                  The easiest way to generate recurring revenue is to make customers keep paying. The harder, and in my view fairer, approach is to keep improving the product until customers genuinely want the next upgrade. That&apos;s the approach I&apos;ve chosen.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="relative z-20 mx-auto max-w-6xl px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] border border-neutral-200 bg-white p-8 shadow-sm md:p-12"
          >
            <div className="mb-10 text-center">
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-800">Product Differentiator</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] text-neutral-900 md:text-5xl">
                Face-Driven Drawing Generation
              </h2>
            </div>

            <div className="mx-auto max-w-4xl text-lg leading-relaxed text-neutral-700">
              Most drawing automation tools rely on Front, Top and Right planes.
              <br />
              <br />
              Drawing Automator for SolidWorks allows engineers to select any face and automatically generate a complete first-pass drawing from that orientation.
            </div>

          </motion.div>
        </section>

        <section className="relative z-20 mx-auto max-w-6xl px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] border border-neutral-200 bg-white p-8 shadow-sm md:p-12"
          >
            <div className="mb-8 text-center">
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-800">Founding User Offer</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] md:text-5xl">
                Drawing Automator for SolidWorks
              </h2>
              <div className="mt-6 text-2xl font-semibold text-neutral-900 md:text-3xl">
                Regular price: NZD 499
              </div>
            </div>

            <div className="mx-auto max-w-4xl rounded-2xl border border-cyan-700/20 bg-cyan-50 p-6 text-center text-lg text-cyan-950 md:text-xl">
              Looking for 25 founding users.
            </div>

            <div className="mt-10 grid gap-6 md:grid-cols-2">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-800">Founding users receive:</p>
                <ul className="mt-5 space-y-3 text-sm text-neutral-700">
                  {[
                    "Free lifetime licence",
                    "Direct influence over future features",
                    "Priority support",
                    "Free updates during development",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-emerald-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-800">In exchange for:</p>
                <ul className="mt-5 space-y-3 text-sm text-neutral-700">
                  {[
                    "Real world testing",
                    "Feedback",
                    "Bug reports",
                    "Optional testimonial if satisfied",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-cyan-700" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-8 text-center text-lg font-medium text-neutral-900">
              Only 25 licences available
            </div>
          </motion.div>
        </section>

        <section className="relative z-20 mx-auto max-w-6xl px-6 py-20">
          <div className="mb-12 text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-800">Workflow</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] md:text-5xl">How It Works</h2>
          </div>

          <div className="grid gap-4 md:grid-cols-8">
            {workflowSteps.map((step, index) => (
              <motion.div
                key={step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.06, duration: 0.4 }}
                className="relative rounded-2xl border border-neutral-200 bg-white p-4 text-center text-sm text-neutral-800 shadow-sm"
              >
                <div className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-cyan-100 text-xs font-semibold text-cyan-800">
                  {index + 1}
                </div>
                <div>{step}</div>
                {index < workflowSteps.length - 1 && (
                  <div className="hidden md:block absolute -right-2 top-1/2 h-px w-4 -translate-y-1/2 bg-neutral-300" />
                )}
              </motion.div>
            ))}
          </div>
        </section>

        <section className="relative z-20 mx-auto max-w-6xl px-6 py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="rounded-[32px] border border-neutral-200 bg-gradient-to-br from-white to-neutral-100 p-8 shadow-sm md:p-12"
          >
            <div className="mb-8 text-center">
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-800">ROI</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] md:text-5xl">
                Recover Engineering Time Every Day
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-4">
              <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-center">
                <div className="text-2xl font-semibold text-neutral-900">10 Drawings Per Day</div>
                <div className="mt-4 text-sm text-neutral-600">Manual Workflow</div>
                <div className="mt-2 text-3xl font-semibold text-cyan-800">≈ 100 Minutes</div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-center">
                <div className="text-2xl font-semibold text-neutral-900">Using Drawing Automator</div>
                <div className="mt-4 text-sm text-neutral-600">Effort</div>
                <div className="mt-2 text-3xl font-semibold text-cyan-800">≈ 10 Minutes</div>
              </div>

              <div className="rounded-2xl border border-neutral-200 bg-white p-6 text-center md:col-span-2">
                <div className="text-sm uppercase tracking-[0.2em] text-neutral-600">Hours Recovered</div>
                <div className="mt-3 text-5xl font-semibold text-neutral-900">≈ 330</div>
                <div className="mt-2 text-xl text-cyan-800">Hours Per Year</div>
              </div>
            </div>

            <p className="mx-auto mt-8 max-w-3xl text-center text-neutral-700">
              At typical engineering charge-out rates the software often pays for itself after only a handful of drawings.
            </p>
          </motion.div>
        </section>

        <section className="relative z-20 mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-800">Software Preview</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] md:text-5xl">Engineering Drawing Output</h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="overflow-hidden rounded-[32px] border border-neutral-200 bg-white shadow-lg shadow-neutral-900/10"
          >
            <div className="flex items-center gap-3 border-b border-neutral-200 px-6 py-4">
              <div className="h-3 w-3 rounded-full bg-red-400" />
              <div className="h-3 w-3 rounded-full bg-yellow-400" />
              <div className="h-3 w-3 rounded-full bg-green-400" />
              <div className="ml-4 text-sm text-neutral-600">Generated Drawing</div>
            </div>

            <div className="grid gap-8 p-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:p-10">
              <div className="space-y-4">
                {featureList.map((item) => (
                  <div key={item} className="flex items-center gap-3 rounded-2xl border border-emerald-700/20 bg-emerald-50 p-3 text-sm text-emerald-900">
                    <CheckCircle2 size={18} className="text-emerald-700" />
                    {item}
                  </div>
                ))}
              </div>

              <div className="overflow-hidden rounded-[24px] border border-white/10 bg-black">
                <video
                  ref={previewVideoRef}
                  key={previewVideo}
                  autoPlay
                  muted
                  playsInline
                  preload="auto"
                  onEnded={() =>
                    setPreviewVideoIndex((index) => (index + 1) % previewVideos.length)
                  }
                  className="aspect-video w-full object-contain"
                >
                  <source src={previewVideo} type="video/mp4" />
                </video>
              </div>
            </div>
          </motion.div>
        </section>

        <section className="relative z-20 mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 grid gap-6 md:grid-cols-4">
            {metrics.map(([number, label]) => (
              <div key={label} className="rounded-[28px] border border-neutral-200 bg-white p-8 text-center shadow-sm">
                <div className="text-5xl font-semibold text-neutral-900">{number}</div>
                <div className="mt-3 text-sm uppercase tracking-[0.18em] text-neutral-600">{label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="relative z-20 mx-auto max-w-6xl px-6 py-20">
          <div className="rounded-[32px] border border-neutral-200 bg-white p-8 shadow-sm md:p-12">
            <div className="text-center">
              <p className="text-xs uppercase tracking-[0.25em] text-cyan-800">Simple Pricing</p>
              <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] md:text-5xl">Standard Price NZD 499 (EARLY ACCESS)</h2>
            </div>

            <div className="mx-auto mt-8 grid max-w-4xl gap-4 md:grid-cols-2">
              <div className="rounded-2xl border border-neutral-200 bg-neutral-50 p-6">
                <ul className="space-y-3 text-sm text-neutral-700">
                  {[
                    "Lifetime Use",
                    "No Subscription",
                    "Parts & Assemblies",
                    "Face-Driven Drawing Creation",
                    "BOM Generation",
                  ].map((item) => (
                    <li key={item} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-emerald-400" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-cyan-700/20 bg-cyan-50 p-6">
                <p className="text-sm uppercase tracking-[0.2em] text-cyan-800">Included</p>
                <div className="mt-6 text-3xl font-semibold text-neutral-900">One-Time Purchase</div>
                <p className="mt-4 text-neutral-700">Built for engineers who need speed without recurring software overhead.</p>
                <Link href="/macro/request-download" className="mt-8 inline-flex items-center gap-3 rounded-2xl bg-cyan-800 px-6 py-3 text-sm font-semibold text-white hover:bg-cyan-900">
                  Request Download – Standard Price NZD 499 (EARLY ACCESS)
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="relative z-20 mx-auto max-w-6xl px-6 py-20">
          <div className="mb-10 text-center">
            <p className="text-xs uppercase tracking-[0.25em] text-cyan-800">Coming Soon</p>
            <h2 className="mt-4 text-3xl font-semibold tracking-[-0.05em] md:text-5xl">Future Products</h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {upcomingProducts.map((product) => (
              <div key={product.title} className="rounded-[28px] border border-neutral-200 bg-white p-8 shadow-sm">
                <div className="text-xl font-semibold text-neutral-900">{product.title}</div>
                <p className="mt-4 text-neutral-700">{product.description}</p>
              </div>
            ))}
          </div>
        </section>
      </div>
      {isDemoOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setIsDemoOpen(false)}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="demo-dialog-title"
            className="w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="mb-4 flex items-center justify-between">
              <h2 id="demo-dialog-title" className="text-sm font-medium text-white">
                Drawing Automator Demo
              </h2>
              <button
                autoFocus
                type="button"
                aria-label="Close demo"
                onClick={() => setIsDemoOpen(false)}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition hover:bg-white/20"
              >
                <X size={20} />
              </button>
            </div>
            <video
              key={demoVideo}
              autoPlay
              muted
              playsInline
              preload="auto"
              onEnded={() =>
                setDemoVideoIndex((index) => (index + 1) % previewVideos.length)
              }
              className="aspect-video max-h-[80vh] w-full rounded-lg bg-black object-contain"
            >
              <source src={demoVideo} type="video/mp4" />
            </video>
          </section>
        </div>
      )}
    </main>
  );
}

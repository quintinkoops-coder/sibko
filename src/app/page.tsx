"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Box, CircleDot, Layers3, Sparkles } from "lucide-react";
import Link from "next/link";

const products = [
  {
    title: "Drawing Automator for SolidWorks",
    status: "Available Now",
    description:
      "Create complete first-pass drawings from any face. Automatically generate views, filtered dimensions and BOMs in under 60 seconds.",
    icon: Sparkles,
    available: true,
  },
  {
    title: "Batch Exporter",
    status: "Coming Soon",
    description:
      "Export PDF, STEP, DXF and other formats across multiple files with a single operation.",
    icon: Box,
    available: false,
  },
  {
    title: "Auto Mirror Configurator",
    status: "Coming Soon",
    description:
      "Automatically generate left-hand and right-hand configurations from existing SolidWorks models.",
    icon: Layers3,
    available: false,
  },
  {
    title: "Auto Lighten",
    status: "In Development",
    description:
      "Automatically generates machined lightening pockets within billet parts, reducing mass, material consumption and modelling time while maintaining critical functional geometry",
    icon: CircleDot,
    available: false,
  },
];

export default function Home() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  async function handleContactSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmissionMessage("");

    const formData = new FormData(event.currentTarget);
    let response: Response | null = null;

    try {
      response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(formData.entries())),
      });
    } catch {
      response = null;
    } finally {
      setIsSubmitting(false);
    }

    if (!response?.ok) {
      setSubmissionMessage("We couldn’t send your message. Please try again shortly.");
      return;
    }

    setHasSubmitted(true);
    setSubmissionMessage("Thanks. Your message has been sent to our team.");
  }

  return (
    <main className="min-h-screen overflow-hidden bg-neutral-50 text-neutral-900 selection:bg-cyan-200 selection:text-cyan-950">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_50%_-10%,rgba(92,109,255,0.08),transparent_34%),radial-gradient(circle_at_90%_45%,rgba(34,211,238,0.06),transparent_28%)]" />
      <div className="pointer-events-none fixed inset-0 opacity-[0.025] [background-image:linear-gradient(rgba(15,23,42,0.7)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,0.7)_1px,transparent_1px)] [background-size:72px_72px]" />

      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950 px-6 py-5 text-white backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <img src="/new-sibko-logo-2026.svg?v=20260927" alt="Sibko Limited" className="h-7 w-auto" />
            <span className="hidden text-xs font-medium uppercase tracking-[0.25em] text-slate-400 sm:inline">SIBKO Limited</span>
          </Link>
          <nav className="flex items-center gap-5 text-[11px] font-medium uppercase tracking-[0.18em] text-slate-400 sm:gap-8">
            <a href="#products" className="hidden transition hover:text-white sm:inline">Products</a>
            <Link href="/about" className="hidden transition hover:text-white sm:inline">About</Link>
            <a href="#contact" className="hidden transition hover:text-white sm:inline">Contact</a>
            <Link
              href="/case-studies"
              className="rounded-lg border border-cyan-300/30 bg-cyan-300/[0.08] px-3 py-2 text-[10px] font-semibold normal-case tracking-normal text-cyan-100 transition hover:border-cyan-200/60 hover:bg-cyan-300/15 sm:px-4"
            >
              Case Studies
            </Link>
          </nav>
        </div>
      </header>

      <div className="relative z-10">
        <section className="mx-auto max-w-6xl px-6 pb-20 pt-28 md:pb-28 md:pt-40">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="max-w-4xl"
          >
            <section className="mb-16 rounded-3xl border border-neutral-200 bg-white/80 p-6 shadow-sm backdrop-blur-xl md:mb-20 md:p-8">
              <h2 className="text-2xl font-semibold tracking-[-0.04em] text-neutral-900 md:text-3xl">
                Available for Contract Engineering Projects
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-neutral-700 md:text-base">
                In addition to developing productivity tools for SolidWorks, I provide contract engineering and product development services for businesses requiring experienced technical support.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-neutral-600 md:text-base">
                My background includes aerospace seating and aircraft interiors, medical devices, electrical products, industrial machinery, scientific instrumentation, manufacturing optimisation and engineering automation. Recent projects have included aircraft weight reduction initiatives, design automation systems, electrical product development, and large-scale industrial equipment design.
              </p>
              <p className="mt-6 text-sm font-medium text-neutral-800 md:text-base">
                I am available for short to medium-term projects involving:
              </p>
              <ul className="mt-3 grid gap-x-8 gap-y-2 text-sm leading-relaxed text-neutral-600 sm:grid-cols-2 md:text-base">
                <li>Mechanical design</li>
                <li>Product development</li>
                <li>SolidWorks and CAD automation</li>
                <li>Design-for-manufacture (DFM)</li>
                <li>Engineering documentation</li>
                <li>Prototype development</li>
                <li>Manufacturing and process improvement</li>
                <li>Technical problem solving and design reviews</li>
              </ul>
              <p className="mt-6 text-sm leading-relaxed text-neutral-700 md:text-base">
                If you&apos;d like to discuss a project, please use the contact form below.
              </p>
            </section>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-700/20 bg-cyan-50 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.2em] text-cyan-800">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-700 shadow-[0_0_12px_rgba(14,116,144,0.35)]" />
              Sibko Software
            </div>
            <h1 className="max-w-4xl text-5xl font-semibold leading-[1.05] tracking-[-0.06em] text-neutral-950 md:text-7xl">
              Engineering Productivity Software for SolidWorks Users
            </h1>
            <p className="mt-8 max-w-2xl text-lg leading-relaxed text-neutral-700 md:text-xl">
              Building practical automation tools that eliminate repetitive CAD work and help engineers focus on design.
            </p>
          </motion.div>
        </section>

        <section id="products" className="mx-auto max-w-6xl scroll-mt-24 px-6 pb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6, ease: "easeOut" }}
            className="mb-8 rounded-2xl border border-neutral-200 bg-white/80 px-5 py-4 shadow-sm backdrop-blur-xl md:flex md:items-center md:justify-between md:px-6"
          >
            <span className="text-sm font-medium text-cyan-800">Available Now: Drawing Automator for SolidWorks</span>
            <span className="mt-2 block text-sm text-neutral-600 md:mt-0">In Development: Batch Exporter, Auto Mirror Configurator, Auto Lighten</span>
          </motion.div>

          <div className="grid gap-5 lg:grid-cols-2">
            {products.map(({ title, status, description, icon: Icon, available }, index) => {
              const card = (
                <div className={`group flex h-full flex-col rounded-[26px] border p-7 shadow-sm transition duration-300 md:p-8 ${available ? "border-cyan-700/20 bg-white hover:-translate-y-1 hover:border-cyan-700/40 hover:shadow-lg hover:shadow-cyan-950/10" : "border-neutral-200 bg-neutral-100 opacity-80"}`}>
                  <div className="flex items-start justify-between gap-4">
                    <div className={`flex h-12 w-12 items-center justify-center rounded-2xl border ${available ? "border-cyan-700/20 bg-cyan-50 text-cyan-800" : "border-neutral-200 bg-neutral-50 text-neutral-500"}`}>
                      <Icon size={21} />
                    </div>
                    <span className={`rounded-full border px-3 py-1 text-[10px] uppercase tracking-[0.16em] ${available ? "border-cyan-700/20 bg-cyan-50 text-cyan-800" : "border-neutral-200 bg-neutral-50 text-neutral-500"}`}>
                      {status}
                    </span>
                  </div>
                  <h2 className="mt-9 text-2xl font-semibold tracking-[-0.04em] text-neutral-900">{title}</h2>
                  <p className="mt-4 flex-1 text-sm leading-relaxed text-neutral-600">{description}</p>
                  {available ? (
                    <span className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-neutral-900 transition group-hover:text-cyan-800">
                      Discover Our First Product <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
                    </span>
                  ) : (
                    <span className="mt-8 text-xs uppercase tracking-[0.18em] text-neutral-500">In development</span>
                  )}
                </div>
              );

              return available ? (
                <motion.div key={title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + index * 0.1, duration: 0.55 }}>
                  <Link href="/macro" aria-label={`Discover ${title}`} className="block h-full">{card}</Link>
                </motion.div>
              ) : (
                <motion.div key={title} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 + index * 0.1, duration: 0.55 }}>
                  {card}
                </motion.div>
              );
            })}
          </div>
        </section>

        <section id="contact" className="mx-auto max-w-6xl scroll-mt-24 border-t border-neutral-200 px-6 py-16 md:py-20">
          <div className="max-w-3xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-cyan-800">Get in touch</p>
            <h2 className="mt-3 text-2xl font-semibold text-neutral-900 md:text-3xl">Contact Us</h2>
            <p className="mt-3 text-sm leading-6 text-neutral-600">
              Have a question about our tools or want to discuss your workflow? Send us a message.
            </p>
          </div>

          {hasSubmitted ? (
            <div role="status" className="mt-8 max-w-3xl border-l-2 border-emerald-600 py-2 pl-4 text-emerald-800">
              {submissionMessage}
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="mt-8 max-w-3xl space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="mb-2 block text-sm font-medium text-neutral-800">Name</label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    required
                    className="w-full border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-cyan-700"
                  />
                </div>
                <div>
                  <label htmlFor="contact-organisation" className="mb-2 block text-sm font-medium text-neutral-800">Organisation</label>
                  <input
                    id="contact-organisation"
                    name="organisation"
                    type="text"
                    autoComplete="organization"
                    maxLength={160}
                    required
                    className="w-full border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-cyan-700"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-email" className="mb-2 block text-sm font-medium text-neutral-800">Email</label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  className="w-full border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-cyan-700"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium text-neutral-800">Message</label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  maxLength={5000}
                  required
                  className="w-full resize-y border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-cyan-700"
                />
              </div>

              {submissionMessage && (
                <p role="alert" className="text-sm text-rose-700">{submissionMessage}</p>
              )}

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex min-h-12 items-center justify-center gap-3 bg-cyan-800 px-6 py-3 text-sm font-semibold text-white transition hover:bg-cyan-900 disabled:cursor-wait disabled:opacity-60"
              >
                {isSubmitting ? "Sending message…" : "Contact Us"}
              </button>
            </form>
          )}
        </section>

        <footer className="border-t border-neutral-200 px-6 py-10">
          <div className="mx-auto flex max-w-6xl flex-col justify-between gap-4 text-xs text-neutral-500 sm:flex-row sm:items-center">
            <span>The first tools in a growing suite of productivity software made for SolidWorks.</span>
            <div className="flex flex-col items-start gap-3 sm:items-end">
              <div className="flex flex-col gap-2">
                <a
                  href="https://www.linkedin.com/company/sibko-ltd/about/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-600 transition hover:text-cyan-800"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true" focusable="false">
                    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
                  </svg>
                  <span>SIBKO Limited</span>
                </a>
                <a
                  href="https://www.linkedin.com/in/quintin-koops-2225b533/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-neutral-600 transition hover:text-cyan-800"
                >
                  <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true" focusable="false">
                    <path d="M20.5 2h-17A1.5 1.5 0 002 3.5v17A1.5 1.5 0 003.5 22h17a1.5 1.5 0 001.5-1.5v-17A1.5 1.5 0 0020.5 2zM8 19H5v-9h3zM6.5 8.25A1.75 1.75 0 118.3 6.5a1.78 1.78 0 01-1.8 1.75zM19 19h-3v-4.74c0-1.42-.6-1.93-1.38-1.93A1.74 1.74 0 0013 14.19a.66.66 0 000 .14V19h-3v-9h2.9v1.3a3.11 3.11 0 012.7-1.4c1.55 0 3.36.86 3.36 3.66z" />
                  </svg>
                  <span>Personal</span>
                </a>
              </div>
              <span>SIBKO Limited © 2026</span>
            </div>
          </div>
        </footer>
      </div>
    </main>
  );
}

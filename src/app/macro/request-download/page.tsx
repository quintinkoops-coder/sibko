"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

export default function RequestDownloadPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionMessage, setSubmissionMessage] = useState("");
  const [hasSubmitted, setHasSubmitted] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setIsSubmitting(true);
    setSubmissionMessage("");

    const formData = new FormData(event.currentTarget);
    const response = await fetch("/api/request-download", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(formData.entries())),
    }).catch(() => null);

    setIsSubmitting(false);

    if (!response?.ok) {
      setSubmissionMessage("We couldn’t send your request. Please try again shortly.");
      return;
    }

    setHasSubmitted(true);
    setSubmissionMessage("Thanks. Your request has been sent to our team.");
  }

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900">
      <header className="sticky top-0 z-50 border-b border-neutral-800 bg-neutral-950 text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4">
          <Link href="/" className="flex items-center gap-3">
            <img src="/new-sibko-logo-2026.svg?v=20260927" alt="SIBKO" className="h-7 w-auto" />
            <span className="hidden text-xs font-medium uppercase tracking-[0.2em] text-neutral-300 sm:inline">SIBKO Limited</span>
          </Link>
          <Link href="/macro" className="text-sm text-neutral-300 transition hover:text-white">
            &larr; Drawing Automator
          </Link>
        </div>
      </header>

      <main className="px-6 py-10 md:py-16">
        <div className="mx-auto max-w-2xl">
          <div className="border-y border-neutral-200 py-8 md:py-10">
            <p className="text-xs uppercase tracking-[0.2em] text-cyan-800">Standard Price NZD 499 (EARLY ACCESS) · One-time purchase</p>
            <h1 className="mt-3 text-3xl font-semibold text-neutral-900 md:text-4xl">Request a Download</h1>
            <div className="mt-5 max-w-xl space-y-4 leading-relaxed text-neutral-700">
              <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-cyan-800">
                Founding User Programme
              </h2>
              <p>
                The first 25 users will receive a <strong className="font-semibold text-neutral-900">complimentary lifetime licence</strong>.
              </p>
              <p>
                Rather than charging for early access, I&apos;d rather reward the people who help improve the product. In return, I ask for practical feedback, bug reports and, if earned, an optional testimonial.
              </p>
              <p>Good software is built with users, not simply for them.</p>
            </div>
          </div>

          {hasSubmitted ? (
            <div role="status" className="mt-8 border-l-2 border-emerald-600 py-2 pl-4 text-emerald-800">
              {submissionMessage}
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-8 space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="mb-2 block text-sm font-medium text-neutral-800">Name</label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    maxLength={120}
                    required
                    className="w-full border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-cyan-700"
                  />
                </div>
                <div>
                  <label htmlFor="organisation" className="mb-2 block text-sm font-medium text-neutral-800">Organisation</label>
                  <input
                    id="organisation"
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
                <label htmlFor="email" className="mb-2 block text-sm font-medium text-neutral-800">Email</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  maxLength={254}
                  required
                  className="w-full border border-neutral-300 bg-white px-4 py-3 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-cyan-700"
                />
              </div>

              <div>
                <label htmlFor="message" className="mb-2 block text-sm font-medium text-neutral-800">Message</label>
                <textarea
                  id="message"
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
                {isSubmitting ? "Sending request…" : "Send Download Request"}
              </button>
            </form>
          )}
        </div>
      </main>
    </div>
  );
}
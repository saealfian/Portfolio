"use client";

import { useState } from "react";
import { ArrowUpRight, Check, Copy, Mail } from "lucide-react";
import { CONTACT } from "@/data/portfolio";
import { GitHubIcon, LinkedInIcon } from "@/components/TechIcons";
import { Reveal } from "@/components/Reveal";

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${CONTACT.email}`;
    }
  };

  return (
    <section
      id="kontak"
      className="relative border-t border-white/5 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 items-start gap-10 rounded-2xl border border-white/10 bg-gradient-to-br from-navy-900/90 via-navy-900/70 to-navy-950 p-6 sm:p-10 lg:grid-cols-12 lg:gap-12">
            {/* Kolom Kiri: Ajakan Kolaborasi */}
            <div className="lg:col-span-7">
              <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
                {CONTACT.eyebrow}
              </span>
              <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                {CONTACT.title}
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
                {CONTACT.description}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
                >
                  <span>Hubungi Saya</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Kolom Kanan: Sosial Media & Email */}
            <div className="lg:col-span-5 lg:border-l lg:border-white/10 lg:pl-10">
              <p className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                Temukan Saya di
              </p>

              <div className="mt-4 flex items-center gap-3">
                <a
                  href={CONTACT.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub Muhammad Sae Alfian"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-navy-950 text-slate-300 transition-all duration-200 hover:border-violet-500/50 hover:text-white hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <GitHubIcon className="h-5 w-5" />
                </a>

                <a
                  href={CONTACT.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn Muhammad Sae Alfian"
                  className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-navy-950 text-slate-300 transition-all duration-200 hover:border-violet-500/50 hover:text-white hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                >
                  <LinkedInIcon className="h-5 w-5" />
                </a>
              </div>

              <div className="mt-6 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-navy-950/80 px-4 py-3">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="flex items-center gap-2.5 text-sm text-slate-200 transition-colors hover:text-violet-300 break-all"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-violet-400"
                      aria-hidden="true"
                    />
                    <span>{CONTACT.email}</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-navy-900 px-2.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-violet-500/40 hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
                  >
                    {copied ? (
                      <>
                        <Check
                          className="h-3.5 w-3.5 text-emerald-400"
                          aria-hidden="true"
                        />
                        <span className="text-emerald-400">Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

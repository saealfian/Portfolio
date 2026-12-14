import { ArrowRight, Terminal } from "lucide-react";
import { PROFILE } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

export function AboutSection() {
  return (
    <section
      id="tentang-saya"
      className="relative border-t border-white/5 bg-navy-900/40 py-20 sm:py-24"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Kolom Kiri: Deskripsi Pribadi */}
        <Reveal className="lg:col-span-6">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Profil Singkat
          </span>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            {PROFILE.aboutTitle}
          </h2>
          <p className="mt-5 text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-7">
            {PROFILE.aboutDescription}
          </p>

          <div className="mt-7">
            <a
              href="#keahlian"
              className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-navy-950/70 px-5 py-2.5 text-sm font-medium text-slate-200 transition-all duration-200 hover:border-violet-500/50 hover:text-white hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500"
            >
              <span>Lihat Teknologi yang Dipelajari</span>
              <ArrowRight className="h-4 w-4 text-violet-400" aria-hidden="true" />
            </a>
          </div>
        </Reveal>

        {/* Kolom Kanan: Ilustrasi Laptop / Workspace Programming (Tanpa Statistik) */}
        <Reveal delayMs={120} className="lg:col-span-6">
          <div className="relative mx-auto max-w-lg rounded-2xl border border-white/10 bg-navy-950/90 p-5 shadow-card-dark">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-px rounded-2xl bg-gradient-to-br from-violet-500/15 via-transparent to-indigo-500/15"
            />

            {/* Header Window Laptop / Editor */}
            <div className="relative flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
              </div>
              <div className="flex items-center gap-1.5 text-xs font-mono text-slate-400">
                <Terminal className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                <span>workspace/portfolio</span>
              </div>
              <span className="text-[11px] font-mono text-violet-300">TSX</span>
            </div>

            {/* Isi Ilustrasi Kode */}
            <div className="relative mt-4 space-y-2.5 font-mono text-xs sm:text-[13px]">
              <div className="flex gap-3">
                <span className="select-none text-slate-600">01</span>
                <p className="text-slate-300">
                  <span className="text-violet-400">export function</span>{" "}
                  <span className="text-sky-300">bangunSolusi</span>() {"{"}
                </p>
              </div>
              <div className="flex gap-3">
                <span className="select-none text-slate-600">02</span>
                <p className="pl-4 text-slate-300">
                  <span className="text-violet-400">const</span> prinsip = [
                </p>
              </div>
              <div className="flex gap-3">
                <span className="select-none text-slate-600">03</span>
                <p className="pl-8 text-emerald-300">
                  &quot;Kode Bersih &amp; Modular&quot;,
                </p>
              </div>
              <div className="flex gap-3">
                <span className="select-none text-slate-600">04</span>
                <p className="pl-8 text-emerald-300">
                  &quot;Desain Modern &amp; Responsif&quot;,
                </p>
              </div>
              <div className="flex gap-3">
                <span className="select-none text-slate-600">05</span>
                <p className="pl-8 text-emerald-300">
                  &quot;Fungsional &amp; Mudah Digunakan&quot;
                </p>
              </div>
              <div className="flex gap-3">
                <span className="select-none text-slate-600">06</span>
                <p className="pl-4 text-slate-300">];</p>
              </div>
              <div className="flex gap-3">
                <span className="select-none text-slate-600">07</span>
                <p className="pl-4 text-slate-300">
                  <span className="text-violet-400">return</span> prinsip;
                </p>
              </div>
              <div className="flex gap-3">
                <span className="select-none text-slate-600">08</span>
                <p className="text-slate-300">{"}"}</p>
              </div>
            </div>

            {/* Base Laptop */}
            <div className="relative mt-5 flex items-center justify-between rounded-xl border border-white/10 bg-navy-900/90 px-4 py-2.5 text-xs text-slate-400">
              <span>Status: Terus Belajar &amp; Berkarya</span>
              <span className="inline-flex items-center gap-1.5 text-emerald-400 font-medium">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                Siap Berkolaborasi
              </span>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

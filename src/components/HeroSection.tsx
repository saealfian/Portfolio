import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import profilePhoto from "../../foto.png";
import { PROFILE, SKILLS } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcons";

export function HeroSection() {
  const heroTechs = SKILLS.slice(0, 7);

  return (
    <section
      id="beranda"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24"
    >
      {/* Ambient Background Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-violet-600/15 blur-[130px]"
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Kolom Kiri: Teks & CTA */}
        <div className="lg:col-span-7 text-left">
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1 text-xs font-semibold tracking-wider text-violet-300">
            <span
              className="h-1.5 w-1.5 rounded-full bg-violet-400"
              aria-hidden="true"
            />
            {PROFILE.badge}
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-[3.1rem] lg:leading-[1.15]">
            {PROFILE.greeting}{" "}
            <span className="bg-gradient-to-r from-violet-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent">
              {PROFILE.name}
            </span>
          </h1>

          <p className="mt-3 text-xl font-bold text-slate-100 sm:text-2xl">
            {PROFILE.headline}
          </p>

          <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400 sm:text-base">
            {PROFILE.heroDescription}
          </p>

          {/* CTA Utama (Download CV dihilangkan sesuai instruksi) */}
          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#proyek"
              className="inline-flex items-center gap-2 rounded-lg bg-gradient-to-r from-violet-500 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-glow transition-all duration-200 hover:brightness-110 hover:-translate-y-0.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
            >
              <span>Lihat Proyek Saya</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Deretan Ikon Teknologi */}
          <div className="mt-10 border-t border-white/10 pt-6">
            <p className="text-xs font-semibold uppercase tracking-widest text-slate-500">
              Teknologi yang Saya Gunakan
            </p>
            <div className="mt-3.5 flex flex-wrap items-center gap-3">
              {heroTechs.map((tech) => (
                <div
                  key={tech.id}
                  title={tech.name}
                  className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-navy-900/80 transition-all duration-200 hover:border-violet-500/40 hover:-translate-y-0.5"
                >
                  <TechIcon id={tech.id} className="h-5 w-5" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Foto Profil + Lingkaran Gradient Ungu + Kartu Kode */}
        <div className="relative mx-auto flex w-full max-w-md items-center justify-center lg:col-span-5">
          {/* Dekorasi Titik di Pojok Kanan Atas */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-2 right-4 grid grid-cols-5 gap-2 opacity-35"
          >
            {Array.from({ length: 20 }).map((_, index) => (
              <span
                key={index}
                className="h-1 w-1 rounded-full bg-violet-400"
              />
            ))}
          </div>

          {/* Lingkaran Gradient Ungu */}
          <div className="relative flex h-[300px] w-[300px] items-end justify-center sm:h-[360px] sm:w-[360px]">
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full bg-gradient-to-br from-violet-500 via-purple-600 to-indigo-700 opacity-90 shadow-[0_0_80px_-10px_rgba(139,92,246,0.65)]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-4 rounded-full ring-1 ring-white/20"
            />

            {/* Foto Pribadi Asli */}
            <div className="relative z-10 h-[92%] w-[86%] overflow-hidden rounded-b-full">
              <Image
                src={profilePhoto}
                alt={`Foto profil ${PROFILE.name}`}
                priority
                sizes="(max-width: 640px) 260px, 320px"
                className="h-full w-full object-contain object-bottom drop-shadow-[0_12px_28px_rgba(0,0,0,0.65)]"
              />
              {/* Gradasi Halus di Bawah Foto */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-navy-950/90 via-navy-950/35 to-transparent"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

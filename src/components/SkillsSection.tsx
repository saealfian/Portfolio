import { SKILLS } from "@/data/portfolio";
import { TechIcon } from "@/components/TechIcons";
import { Reveal } from "@/components/Reveal";

export function SkillsSection() {
  return (
    <section
      id="keahlian"
      className="relative border-t border-white/5 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Keahlian
          </span>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Teknologi yang Saya Pelajari
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Kumpulan bahasa pemrograman, framework, dan tools yang saya gunakan
            dalam membangun aplikasi web modern.
          </p>
        </Reveal>

        {/* Grid 3 Kolom Tanpa Persentase & Tanpa Progress Bar */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill, index) => (
            <Reveal key={skill.id} delayMs={index * 45}>
              <div className="group flex items-center gap-4 rounded-xl border border-white/10 bg-navy-900/70 p-4 transition-all duration-200 hover:border-violet-500/45 hover:bg-navy-850 hover:-translate-y-0.5 hover:shadow-glow">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-navy-950 transition-transform duration-200 group-hover:scale-105">
                  <TechIcon id={skill.id} className="h-6 w-6" />
                </div>
                <div className="min-w-0">
                  <h3 className="text-base font-semibold text-white">
                    {skill.name}
                  </h3>
                  <p className="text-xs text-slate-400">{skill.category}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

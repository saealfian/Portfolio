import Image from "next/image";
import { ArrowUpRight, Clock } from "lucide-react";
import uangkuImage from "../../Uangku.png";
import kopiSoreImage from "../../KopiSore.png";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";
import { Reveal } from "@/components/Reveal";

function ProjectThumbnail({
  variant,
  title,
}: {
  variant: ProjectItem["variant"];
  title: string;
}) {
  if (variant === "uangku" || variant === "kopisore") {
    const src = variant === "uangku" ? uangkuImage : kopiSoreImage;
    return (
      <div className="relative h-48 w-full overflow-hidden rounded-t-xl border-b border-white/10 bg-navy-950">
        <Image
          src={src}
          alt={`Tampilan proyek ${title}`}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
          className="object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy-950/50 via-transparent to-transparent"
        />
      </div>
    );
  }

  return (
    <div className="relative flex h-48 w-full items-center justify-center overflow-hidden rounded-t-xl border-b border-white/10 bg-navy-950/70 p-4">
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="flex h-11 w-11 items-center justify-center rounded-full border border-dashed border-violet-400/40 bg-violet-500/10 text-violet-300">
          <Clock className="h-5 w-5" aria-hidden="true" />
        </span>
        <span className="text-xs font-medium text-slate-400">
          Slot Proyek Berikutnya
        </span>
      </div>
    </div>
  );
}

export function ProjectsSection() {
  return (
    <section
      id="proyek"
      className="relative border-t border-white/5 bg-navy-900/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal className="text-center">
          <span className="text-xs font-semibold uppercase tracking-widest text-violet-400">
            Proyek Pilihan
          </span>
          <h2 className="mt-2.5 text-2xl font-bold tracking-tight text-white sm:text-3xl">
            Beberapa Karya Terbaik Saya
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm text-slate-400 sm:text-base">
            Beberapa proyek website yang telah saya bangun dan publikasikan.
          </p>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <Reveal key={project.number} delayMs={index * 80} className="flex">
              <article
                className={`group relative flex w-full flex-col rounded-xl border transition-all duration-300 ${
                  project.isPlaceholder
                    ? "border-dashed border-white/15 bg-navy-900/40"
                    : "border-white/10 bg-navy-900/80 hover:border-violet-500/50 hover:-translate-y-1 hover:shadow-card-dark"
                }`}
              >
                {/* Nomor Proyek */}
                <span className="absolute left-3.5 top-3.5 z-10 rounded-md border border-white/15 bg-navy-950/85 px-2 py-0.5 font-mono text-[11px] font-semibold text-slate-300 backdrop-blur-sm">
                  {project.number}
                </span>

                <ProjectThumbnail
                  variant={project.variant}
                  title={project.title}
                />

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="text-lg font-bold text-white">
                      {project.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-400">
                      {project.description}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-white/10 pt-4">
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md border border-white/10 bg-navy-950/70 px-2 py-0.5 text-[11px] font-medium text-slate-300"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    {project.url && !project.isPlaceholder ? (
                      <a
                        href={project.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-violet-400 transition-colors hover:text-violet-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-violet-500 rounded"
                      >
                        <span>Lihat Proyek</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="text-xs font-medium text-slate-500">
                        Segera Hadir
                      </span>
                    )}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

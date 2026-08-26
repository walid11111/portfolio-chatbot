import { Briefcase, Calendar } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { portfolioData } from "@/lib/constants";

export function ExperienceSection() {
  return (
    <section id="experience" className="py-20">
      <Reveal>
        <h2 className="section-heading">
          <span className="number">02.</span> Experience
          <span className="line" />
        </h2>
      </Reveal>

      <ol className="relative space-y-10 ml-3 pl-8">
        {/* Glowing spine */}
        <span
          aria-hidden
          className="absolute left-0 top-1 bottom-1 w-px bg-gradient-to-b from-mint via-aqua/50 to-transparent"
        />

        {portfolioData.experience.map((job, i) => (
          <li key={i} className="relative">
            <span className="absolute -left-[37px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-navy-light border border-mint/60 shadow-glow-mint">
              {job.current ? (
                <span className="h-1.5 w-1.5 rounded-full bg-mint animate-pulse" />
              ) : (
                <Briefcase size={9} className="text-slate-body" />
              )}
            </span>

            <Reveal delay={i * 70}>
              <div className="group glass-card p-6 !translate-y-0 hover:!-translate-y-1">
                <p className="font-mono text-xs text-slate-body flex items-center gap-2">
                  <Calendar size={12} /> {job.period}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-slate-lightest group-hover:text-mint transition-colors">
                  {job.role}{" "}
                  {job.current && (
                    <span className="ml-1 align-middle rounded-full bg-mint/10 px-2.5 py-0.5 font-mono text-[11px] font-normal text-mint border border-mint/20">
                      current
                    </span>
                  )}
                </h3>
                <p className="text-sm text-mint/90 mt-0.5">{job.company}</p>
                <ul className="mt-4 space-y-2.5">
                  {job.bullets.map((bullet, j) => (
                    <li key={j} className="flex gap-3 text-sm leading-relaxed">
                      <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-mint" />
                      {bullet}
                    </li>
                  ))}
                </ul>
                <div className="mt-4 flex flex-wrap gap-2">
                  {job.tech.map((t) => (
                    <span key={t} className="chip">
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

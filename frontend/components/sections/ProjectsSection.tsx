import { ExternalLink, Folder, Bot, Scale, Workflow, ShieldCheck } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { portfolioData } from "@/lib/constants";

const ICONS: Record<string, React.ReactNode> = {
  scale: <Scale size={22} />,
  workflow: <Workflow size={22} />,
  bot: <Bot size={22} />,
  shield: <ShieldCheck size={22} />,
};

export function ProjectsSection() {
  return (
    <section id="projects" className="py-20">
      <Reveal>
        <h2 className="section-heading">
          <span className="number">03.</span> Projects
          <span className="line" />
        </h2>
      </Reveal>

      {/* Featured */}
      <div className="grid gap-5 md:grid-cols-2">
        {portfolioData.featuredProjects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 2) * 80}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass-card flex h-full flex-col justify-between p-6 focus-visible:outline-mint"
            >
              <div>
                <div className="mb-6 flex items-start justify-between">
                  <div className="rounded-lg border border-navy-border bg-navy-deep/70 p-2.5 text-mint shadow-glow-aqua">
                    {ICONS[project.icon] ?? <Folder size={22} strokeWidth={1.2} />}
                  </div>
                  <ExternalLink
                    size={16}
                    className="text-slate-body group-hover:text-mint transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
                <h3 className="text-xl font-semibold text-slate-lightest group-hover:text-aurora transition-colors">
                  {project.title}
                </h3>
                <p className="font-mono text-xs text-slate-body mt-1 mb-4">{project.subtitle}</p>
                <p className="text-sm leading-relaxed">{project.description}</p>
              </div>
              <div className="mt-6 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs text-slate-body group-hover:text-slate-light transition-colors">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </a>
          </Reveal>
        ))}
      </div>

      {/* Archive */}
      <Reveal delay={120}>
        <h3 className="mt-16 mb-6 font-mono text-sm uppercase tracking-widest text-slate-body flex items-center gap-3">
          More projects
          <span className="h-px w-14 bg-gradient-to-r from-navy-border to-transparent" aria-hidden />
          <span className="text-mint/70 normal-case tracking-normal text-xs">
            {portfolioData.otherProjects.length} experiments
          </span>
        </h3>
      </Reveal>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {portfolioData.otherProjects.map((project, i) => (
          <Reveal key={project.title} delay={(i % 3) * 60}>
            <a
              href={project.link}
              target="_blank"
              rel="noopener noreferrer"
              className="group glass-card !shadow-none flex h-full flex-col p-5 hover:!shadow-glow-aqua"
            >
              <div className="flex items-center justify-between mb-4">
                <Folder size={22} className="text-mint" strokeWidth={1.3} />
                <ExternalLink size={15} className="text-slate-body group-hover:text-mint transition-colors" />
              </div>
              <h4 className="font-semibold text-slate-lightest group-hover:text-mint transition-colors leading-snug">
                {project.title}
              </h4>
              <p className="mt-2.5 text-[13px] leading-relaxed grow">{project.description}</p>
              <p className="mt-4 font-mono text-[11px] text-slate-body/90">
                {project.tags.join(" · ")}
              </p>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

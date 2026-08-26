import { Award, GraduationCap, Languages } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { portfolioData } from "@/lib/constants";

export function SkillsSection() {
  const { education, awards, languagesSpoken } = portfolioData;

  return (
    <section id="skills" className="py-20">
      <Reveal>
        <h2 className="section-heading">
          <span className="number">04.</span> Skills &amp; Education
          <span className="line" />
        </h2>
      </Reveal>

      <div className="grid md:grid-cols-5 gap-4">
        {/* Stack cells — bento style */}
        <div className="md:col-span-3 grid sm:grid-cols-2 gap-4">
          {portfolioData.skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={i * 50}>
              <div className="glass-card p-5 h-full">
                <p className="terminal-label text-mint mb-3 flex items-center justify-between">
                  {group.category}
                  <span className="text-slate-body/50 normal-case tracking-normal text-[10px]">
                    {String(group.skills.length).padStart(2, "0")}
                  </span>
                </p>
                <ul className="flex flex-wrap gap-1.5">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded bg-navy-deep/70 border border-navy-border px-2.5 py-1 text-xs text-slate-light transition-colors hover:text-mint hover:border-mint/40"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Side cards */}
        <div className="md:col-span-2 space-y-4">
          <Reveal delay={100}>
            <div className="glass-card p-6">
              <p className="terminal-label text-mint mb-4 flex items-center gap-2">
                <GraduationCap size={14} /> Education
              </p>
              <h4 className="font-semibold text-slate-lightest leading-snug">{education.degree}</h4>
              <p className="mt-1.5 text-sm">{education.institution}</p>
              <p className="text-sm text-slate-body">{education.location}</p>
              <p className="mt-3 inline-block rounded-full bg-mint/10 border border-mint/20 px-3 py-1 font-mono text-xs text-mint">
                CGPA {education.cgpa}
              </p>
            </div>
          </Reveal>

          <Reveal delay={160}>
            <div className="glass-card p-6">
              <p className="terminal-label text-mint mb-4 flex items-center gap-2">
                <Award size={14} /> Awards
              </p>
              <ul className="space-y-4">
                {awards.map((award) => (
                  <li key={award.title} className="text-sm leading-relaxed">
                    <p className="font-semibold text-slate-lightest">{award.title}</p>
                    <p className="text-slate-body mt-0.5">{award.detail}</p>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={220}>
            <div className="glass-card p-6">
              <p className="terminal-label text-mint mb-4 flex items-center gap-2">
                <Languages size={14} /> Languages
              </p>
              <ul className="space-y-2 text-sm">
                {languagesSpoken.map((lang) => (
                  <li key={lang.name} className="flex justify-between gap-4">
                    <span className="text-slate-lightest font-medium">{lang.name}</span>
                    <span className="text-slate-body text-right">{lang.level}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { Download, FileText, Eye, Check } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { portfolioData } from "@/lib/constants";

export function CvSection() {
  const [downloaded, setDownloaded] = useState(false);
  const { resumeUrl, name } = portfolioData.profile;

  function handleDownload() {
    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 4000);
  }

  return (
    <section id="resume" className="py-16">
      <Reveal>
        <h2 className="section-heading">
          <span className="number">05.</span> Résumé
          <span className="line" />
        </h2>
      </Reveal>

      <Reveal delay={100}>
        <div className="glass-card p-6 md:p-8 flex flex-col md:flex-row items-start md:items-center gap-6 justify-between bg-gradient-to-r from-navy-light/80 via-navy-lighter/60 to-navy-light/80">
          <div className="flex items-start gap-4">
            <div className="rounded-xl border border-mint/25 bg-navy-deep/70 p-3.5 text-mint shadow-glow-mint animate-float">
              <FileText size={26} strokeWidth={1.4} />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-slate-lightest">
                {name} — Curriculum Vitae
              </h3>
              <p className="mt-1 text-sm max-w-md leading-relaxed">
                One page, everything that matters: experience, RAG &amp; agent projects,
                education and awards. Prefer a quick look instead? Preview it right here.
              </p>
              <p className="mt-2 font-mono text-[11px] uppercase tracking-widest text-slate-body/70">
                pdf · ~110 kb · walid-khan-cv.pdf
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !py-2.5 !px-4 !text-[13px]"
            >
              <Eye size={15} />
              View online
            </a>
            <a
              href={resumeUrl}
              download
              onClick={handleDownload}
              className="btn-solid !py-2.5 !px-4 !text-[13px]"
            >
              {downloaded ? <Check size={15} /> : <Download size={15} />}
              {downloaded ? "Downloading…" : "Download CV"}
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

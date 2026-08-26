"use client";

import { useEffect, useState } from "react";
import { MapPin, GraduationCap, Clock, Braces, Cpu } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { portfolioData } from "@/lib/constants";

function useLocalTime() {
  const [time, setTime] = useState("");
  useEffect(() => {
    const update = () =>
      setTime(
        new Date().toLocaleTimeString("en-US", {
          hour: "2-digit",
          minute: "2-digit",
          timeZone: "Asia/Karachi",
        })
      );
    update();
    const id = setInterval(update, 30_000);
    return () => clearInterval(id);
  }, []);
  return time;
}

export function AboutSection() {
  const localTime = useLocalTime();

  return (
    <section id="about" className="py-20">
      <Reveal>
        <h2 className="section-heading">
          <span className="number">01.</span> About Me
          <span className="line" />
        </h2>
      </Reveal>

      <div className="grid gap-4 md:grid-cols-3 auto-rows-[minmax(0,auto)]">
        {/* Bio — wide cell */}
        <Reveal className="md:col-span-2 md:row-span-2">
          <div className="glass-card h-full p-6">
            <p className="terminal-label text-mint mb-4 flex items-center gap-2">
              <Braces size={13} /> {"// profile.py"}
            </p>
            <div className="space-y-4 leading-relaxed text-[15px]">
              {portfolioData.about.paragraphs.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
          </div>
        </Reveal>

        {/* Stat cells */}
        {portfolioData.about.highlights.slice(0, 2).map((item, i) => (
          <Reveal key={item.label} delay={80 + i * 60}>
            <div className="glass-card p-5 h-full flex flex-col justify-center">
              <p className="font-mono text-3xl font-bold text-aurora">{item.value}</p>
              <p className="mt-1.5 text-sm leading-snug">{item.label}</p>
            </div>
          </Reveal>
        ))}

        {portfolioData.about.highlights.slice(2).map((item, i) => (
          <Reveal key={item.label} delay={200 + i * 60}>
            <div className="glass-card p-5 h-full flex flex-col justify-center">
              <p className="font-mono text-3xl font-bold text-aurora">{item.value}</p>
              <p className="mt-1.5 text-sm leading-snug">{item.label}</p>
            </div>
          </Reveal>
        ))}

        {/* Location + time */}
        <Reveal delay={320}>
          <div className="glass-card p-5 space-y-2.5 text-sm">
            <p className="flex items-center gap-2.5">
              <MapPin size={15} className="text-mint shrink-0" />
              {portfolioData.profile.location}
            </p>
            <p className="flex items-center gap-2.5 font-mono text-xs text-slate-body">
              <Clock size={14} className="text-mint shrink-0" />
              Local time · PKT {localTime}
            </p>
          </div>
        </Reveal>

        {/* Education strip */}
        <Reveal delay={380} className="md:col-span-2">
          <div className="glass-card p-5 flex items-start gap-3">
            <GraduationCap size={18} className="text-mint shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-slate-lightest">
                BS Computer Science — Artificial Intelligence
              </p>
              <p className="text-sm mt-0.5">
                UET Mardan · CGPA{" "}
                <span className="font-mono text-mint">{portfolioData.education.cgpa}</span> · Dean&apos;s
                List 2024 &amp; 2025
              </p>
            </div>
            <Cpu size={16} className="ml-auto text-slate-body/60 shrink-0 hidden sm:block" aria-hidden />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

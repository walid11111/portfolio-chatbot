"use client";

import { useEffect, useState } from "react";
import { ArrowDown, Download, Sparkles } from "lucide-react";
import { portfolioData } from "@/lib/constants";

function useTypewriter(words: string[], typeSpeed = 55, deleteSpeed = 26, pause = 2200) {
  const [index, setIndex] = useState(0);
  // Start pre-filled so the hero is never empty on first paint.
  const [text, setText] = useState(words[0]);
  const [deleting, setDeleting] = useState(false);
  const [started, setStarted] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setStarted(true), pause);
    return () => clearTimeout(t);
  }, [pause]);

  useEffect(() => {
    if (!started) return;
    const word = words[index % words.length];
    let timeout: ReturnType<typeof setTimeout>;

    if (!deleting && text === word) {
      timeout = setTimeout(() => setDeleting(true), pause);
    } else if (deleting && text === "") {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
    } else {
      timeout = setTimeout(
        () =>
          setText(
            deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)
          ),
        deleting ? deleteSpeed : typeSpeed
      );
    }
    return () => clearTimeout(timeout);
  }, [text, deleting, index, started, words, typeSpeed, deleteSpeed, pause]);

  return text;
}

export function Hero() {
  const typed = useTypewriter(portfolioData.profile.rotatingTitles);

  return (
    <section className="relative min-h-[92vh] flex flex-col justify-center pt-24 pb-16">
      <div className="absolute inset-0 bg-blueprint pointer-events-none" aria-hidden />

      <div className="relative">
        <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-mint/25 bg-navy-light/70 backdrop-blur px-4 py-1.5 font-mono text-xs text-mint shadow-glow-mint">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-mint animate-pulse-ring" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-mint" />
          </span>
          open_to_work · AI / LLM / Backend roles
        </div>

        <p className="terminal-label text-mint mb-4">$ whoami</p>
        <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-slate-lightest">
          {portfolioData.profile.name}
        </h1>
        <h2 className="mt-3 text-3xl md:text-5xl font-bold min-h-[1.2em] text-slate-body">
          <span className="text-aurora">{typed}</span>
          <span className="text-mint animate-pulse">|</span>
        </h2>

        <p className="mt-8 max-w-xl text-base md:text-lg leading-relaxed">
          I&apos;m an <strong className="text-slate-lightest font-semibold">AI Engineer</strong> with
          1+ year of experience architecting{" "}
          <strong className="text-slate-lightest font-semibold">
            advanced RAG applications
          </strong>{" "}
          and <strong className="text-slate-lightest font-semibold">agentic AI workflows</strong>.
          Currently building LLM-powered products at IREG-IT.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href="#projects" className="btn-solid">
            Check out my work
            <ArrowDown size={16} />
          </a>
          <a href={portfolioData.profile.resumeUrl} className="btn-outline" download>
            <Download size={16} />
            Download CV
          </a>
          <a href="#contact" className="font-mono text-sm text-slate-body hover:text-mint transition-colors underline-offset-4 hover:underline">
            get_in_touch →
          </a>
        </div>

        <div className="mt-12 flex items-center gap-3 text-slate-body/80" aria-hidden>
          <Sparkles size={14} className="text-mint shrink-0" />
          <div className="flex gap-x-5 gap-y-1 flex-wrap font-mono text-xs">
            <span>RAG Pipelines</span>
            <span className="text-navy-border">/</span>
            <span>Agentic Workflows</span>
            <span className="text-navy-border">/</span>
            <span>FastAPI Backends</span>
            <span className="text-navy-border">/</span>
            <span>Vector Search</span>
          </div>
        </div>
      </div>
    </section>
  );
}

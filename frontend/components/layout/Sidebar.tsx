"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Github, Linkedin, Mail, Menu, X, Phone, FileText } from "lucide-react";
import { portfolioData } from "@/lib/constants";

const NAV_ITEMS = [
  { number: "01", label: "About", href: "/#about" },
  { number: "02", label: "Experience", href: "/#experience" },
  { number: "03", label: "Projects", href: "/#projects" },
  { number: "04", label: "Skills", href: "/#skills" },
  { number: "05", label: "Résumé", href: "/#resume" },
  { number: "06", label: "Contact", href: "/#contact" },
];

function SocialLinks({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-5 ${className}`}>
      <a
        href={portfolioData.profile.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="GitHub"
        className="text-slate-light hover:text-mint transition-colors -translate-y-0.5"
      >
        <Github size={20} />
      </a>
      {portfolioData.profile.linkedin && (
        <a
          href={portfolioData.profile.linkedin}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
          className="text-slate-light hover:text-mint transition-colors"
        >
          <Linkedin size={20} />
        </a>
      )}
      <a
        href={`mailto:${portfolioData.profile.email}`}
        aria-label="Email"
        className="text-slate-light hover:text-mint transition-colors"
      >
        <Mail size={20} />
      </a>
      <a
        href={portfolioData.profile.resumeUrl}
        download
        aria-label="Download CV"
        title="Download CV"
        className="text-slate-light hover:text-mint transition-colors"
      >
        <FileText size={19} />
      </a>
    </div>
  );
}

export function Sidebar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(`/#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    NAV_ITEMS.forEach(({ href }) => {
      const el = document.querySelector(href.replace("/#", "#"));
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Mobile header */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 py-4 bg-navy/90 backdrop-blur border-b border-navy-border">
        <Link href="/" className="font-mono text-xl font-bold text-mint">
          {portfolioData.profile.logo}
        </Link>
        <div className="flex items-center gap-4">
          <SocialLinks />
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            className="text-mint"
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile menu overlay */}
      {menuOpen && (
        <nav className="lg:hidden fixed inset-0 z-30 bg-navy/98 backdrop-blur pt-20 flex flex-col items-center justify-center gap-6">
          {NAV_ITEMS.map(({ number, label, href }) => (
            <Link
              key={label}
              href={href}
              onClick={() => setMenuOpen(false)}
              className="text-slate-lightest text-2xl font-medium hover:text-mint transition-colors"
            >
              <span className="font-mono text-mint text-base mr-2">{number}.</span>
              {label}
            </Link>
          ))}
          <p className="mt-6 text-sm font-mono text-slate-body flex items-center gap-2">
            <Phone size={14} /> {portfolioData.profile.phone}
          </p>
        </nav>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex fixed top-0 left-0 bottom-0 z-40 w-[280px] xl:w-[320px] flex-col justify-between px-10 py-12">
        <div>
          <Link href="/" className="block group w-fit">
            <span className="font-mono text-3xl font-bold text-slate-lightest group-hover:text-mint transition-colors">
              {portfolioData.profile.logo}
            </span>
          </Link>
          <h1 className="mt-8 text-lg font-bold text-slate-lightest leading-snug">
            {portfolioData.profile.name}
          </h1>
          <p className="mt-1 text-sm text-slate-body">{portfolioData.profile.title}</p>

          <p className="mt-4 text-sm leading-relaxed line-clamp-3">
            {portfolioData.profile.tagline}
          </p>

          <nav aria-label="Primary" className="mt-12">
            <ul className="space-y-1.5">
              {NAV_ITEMS.map(({ number, label, href }) => (
                <li key={label}>
                  <Link
                    href={href}
                    className={`group flex items-center gap-2 py-1 text-sm font-medium transition-colors hover:text-mint ${
                      activeSection === href ? "text-mint" : "text-slate-body"
                    }`}
                  >
                    <span
                      className={`h-px transition-all duration-300 ${
                        activeSection === href
                          ? "w-9 bg-mint"
                          : "w-4 bg-slate-body group-hover:w-7 group-hover:bg-mint"
                      }`}
                    />
                    <span className="font-mono text-xs">{number}.</span> {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="space-y-6">
          <SocialLinks />
          <p className="text-xs font-mono text-slate-body/60 leading-relaxed">
            {portfolioData.profile.location}
          </p>
        </div>
      </aside>
    </>
  );
}

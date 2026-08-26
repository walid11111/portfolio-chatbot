import { Github, Linkedin, Mail, MessageCircle, Phone, MapPin } from "lucide-react";
import { Reveal } from "@/components/Reveal";
import { portfolioData } from "@/lib/constants";

export function ContactSection() {
  return (
    <section id="contact" className="py-24">
      <Reveal>
        <p className="font-mono text-mint mb-4">06. What&apos;s next?</p>
      </Reveal>
      <Reveal delay={80}>
        <h2 className="text-4xl md:text-5xl font-bold text-slate-lightest">
          Let&apos;s build something intelligent.
        </h2>
      </Reveal>
      <Reveal delay={160}>
        <p className="mt-6 max-w-xl leading-relaxed">
          I&apos;m currently open to{" "}
          <strong className="text-slate-lightest">
            AI Engineer, LLM Engineer, Machine Learning Engineer,
          </strong>{" "}
          and <strong className="text-slate-lightest">Python Backend Developer</strong> roles.
          Whether you have a question or just want to say hi — my inbox is always open. Or ask my
          AI assistant in the bottom-right corner.
        </p>
      </Reveal>
      <Reveal delay={240}>
        <div className="mt-10 flex flex-wrap items-center gap-4">
          <a href={`mailto:${portfolioData.profile.email}`} className="btn-outline">
            <Mail size={16} />
            Say hello
          </a>
          <a
            href={portfolioData.profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="btn-outline !border-navy-border !text-slate-light hover:!text-mint hover:!border-mint"
          >
            <Github size={16} /> GitHub
          </a>
          {portfolioData.profile.linkedin && (
            <a
              href={portfolioData.profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !border-navy-border !text-slate-light hover:!text-mint hover:!border-mint"
            >
              <Linkedin size={16} /> LinkedIn
            </a>
          )}
        </div>
      </Reveal>
      <Reveal delay={320}>
        <div className="mt-12 grid gap-4 sm:grid-cols-3 max-w-2xl font-mono text-xs">
          <p className="flex items-center gap-2.5 text-slate-body">
            <Mail size={14} className="text-mint shrink-0" />
            {portfolioData.profile.email}
          </p>
          <p className="flex items-center gap-2.5 text-slate-body">
            <Phone size={14} className="text-mint shrink-0" />
            {portfolioData.profile.phone}
          </p>
          <p className="flex items-center gap-2.5 text-slate-body">
            <MapPin size={14} className="text-mint shrink-0" />
            {portfolioData.profile.location}
          </p>
        </div>
      </Reveal>
      <Reveal delay={380}>
        <p className="mt-10 flex items-center gap-2 text-sm text-slate-body/70">
          <MessageCircle size={15} className="text-mint" />
          Tip: try asking the chatbot &ldquo;What experience does Walid have with RAG?&rdquo;
        </p>
      </Reveal>
    </section>
  );
}

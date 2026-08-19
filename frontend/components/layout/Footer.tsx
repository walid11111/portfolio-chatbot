import { Github, Linkedin, Mail } from "lucide-react";
import { portfolioData } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-dark py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-400 text-sm">
            &copy; 2026 {portfolioData.profile.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={portfolioData.contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors"
            >
              <Github size={20} />
            </a>
            <a
              href={portfolioData.contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-400 hover:text-primary transition-colors"
            >
              <Linkedin size={20} />
            </a>
            <a
              href={`mailto:${portfolioData.contact.email}`}
              className="text-gray-400 hover:text-primary transition-colors"
            >
              <Mail size={20} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

"use client";

import { Github, Linkedin, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border px-6 py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 md:flex-row">
        <div className="flex items-center gap-6">
          <a
            href="#"
            className="font-mono text-xs tracking-widest text-muted-foreground uppercase hover:text-foreground transition-colors"
          >
            <span className="text-accent-red">{"/"} </span>Aryaman Rao
          </a>
          <span className="font-mono text-[10px] text-muted-foreground/40">
            Built with precision
          </span>
        </div>

        <div className="flex items-center gap-4">
          <a
            href="https://github.com/aryamanr26"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="GitHub profile"
          >
            <Github size={16} />
          </a>
          <a
            href="https://www.linkedin.com/in/aryamanrao26/"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="LinkedIn profile"
          >
            <Linkedin size={16} />
          </a>
          <a
            href="mailto:aryamanr@umich.edu"
            className="text-muted-foreground transition-colors hover:text-foreground"
            aria-label="Send email"
          >
            <Mail size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}

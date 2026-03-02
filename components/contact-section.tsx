"use client";

import { motion } from "framer-motion";
import { Github, Linkedin, Mail, ArrowUpRight, Download } from "lucide-react";

const links = [
  {
    label: "Email",
    href: "mailto:aryamanr@umich.edu",
    value: "aryamanr@umich.edu",
    icon: Mail,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/aryamanrao26/",
    value: "/in/aryamanrao26",
    icon: Linkedin,
  },
  {
    label: "GitHub",
    href: "https://github.com/aryamanr26",
    value: "@aryamanr26",
    icon: Github,
  },
];

export function ContactSection() {
  return (
    <section id="contact" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="font-mono text-xs tracking-widest text-accent-red uppercase">
            06
          </span>
          <span className="h-px w-12 bg-accent-red" />
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Contact
          </span>
        </motion.div>

        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              {"Let's build something"}
              <span className="text-accent-red"> real</span>
            </motion.h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mb-8 max-w-md text-base leading-relaxed text-muted-foreground"
            >
              {
                "I'm always interested in discussing new opportunities in autonomous systems, field robotics, and perception. Whether you're building robots or deploying them \u2014 let's talk."
              }
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex flex-col gap-4"
            >
              {links.map((link) => {
                const Icon = link.icon;
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-sm border border-border bg-card p-4 transition-all hover:border-muted-foreground/30 hover:bg-secondary/50"
                  >
                    <Icon size={18} className="text-muted-foreground" />
                    <div className="flex-1">
                      <span className="block font-mono text-[10px] tracking-widest text-muted-foreground/60 uppercase">
                        {link.label}
                      </span>
                      <span className="text-sm text-foreground">
                        {link.value}
                      </span>
                    </div>
                    <ArrowUpRight
                      size={14}
                      className="text-muted-foreground transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent-red"
                    />
                  </a>
                );
              })}
            </motion.div>

            <motion.a
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              href="https://drive.google.com/file/d/1L7yDmVekWDTRuUaSI9PqVMfKp8AUbYSm/view?usp=sharing"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 group flex items-center gap-4 rounded-sm border border-accent-blue/30 bg-accent-blue/5 p-4 transition-all hover:border-accent-blue/60 hover:bg-accent-blue/10"
            >
              <Download size={18} className="text-accent-blue" />
              <div className="flex-1">
                <span className="block font-mono text-[10px] tracking-widest text-accent-blue uppercase">
                  Resume
                </span>
                <span className="text-sm text-foreground">Download CV</span>
              </div>
              <ArrowUpRight
                size={14}
                className="text-accent-blue transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </motion.a>
          </div>

          {/* Right side decorative */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3 }}
            className="hidden items-center justify-center lg:flex"
          >
            <div className="relative flex h-64 w-64 items-center justify-center">
              {/* Decorative rings */}
              <div className="absolute inset-0 rounded-full border border-border/30" />
              <div className="absolute inset-4 rounded-full border border-border/20" />
              <div className="absolute inset-8 rounded-full border border-accent-red/10" />
              <div className="absolute inset-12 rounded-full border border-accent-blue/10" />

              {/* Center dot */}
              <div className="relative flex h-16 w-16 items-center justify-center rounded-full border border-border bg-card">
                <div className="h-3 w-3 rounded-full bg-accent-red animate-pulse" />
              </div>

              {/* Orbiting markers */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0"
              >
                <div className="absolute top-0 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-accent-blue" />
              </motion.div>
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-4"
              >
                <div className="absolute right-0 top-1/2 h-1 w-1 -translate-y-1/2 rounded-full bg-accent-red" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

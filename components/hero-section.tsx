"use client";

import { motion } from "framer-motion";
import { ArrowDown, ExternalLink } from "lucide-react";

export function HeroSection() {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden px-6">
      {/* Grid background pattern */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.04] dark:opacity-[0.03]"
        style={{
          backgroundImage:
            "linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Accent lines */}
      <div className="absolute left-0 top-1/3 h-px w-32 bg-accent-red/40" />
      <div className="absolute right-0 bottom-1/3 h-px w-32 bg-accent-blue/40" />
      <div className="absolute top-0 left-1/4 h-24 w-px bg-accent-red/20" />
      <div className="absolute bottom-0 right-1/4 h-24 w-px bg-accent-blue/20" />

      <div className="relative z-10 mx-auto max-w-4xl text-center">
        {/* Status badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mb-8 inline-flex items-center gap-2 rounded-full border border-border bg-secondary/50 px-4 py-1.5"
        >
          <span className="h-2 w-2 rounded-full bg-accent-red animate-pulse" />
          <span className="font-mono text-xs tracking-wider text-muted-foreground uppercase">
            Available for new opportunities
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mb-6 text-4xl font-bold leading-tight tracking-tight text-foreground text-balance md:text-6xl lg:text-7xl"
        >
          Physical AI &
          <span className="block text-accent-red">
            {"Autonomous Systems "}Engineer
          </span>
        </motion.h1>

        {/* Statement */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mx-auto mb-10 max-w-2xl text-base leading-relaxed text-muted-foreground md:text-lg"
        >
          {
            "I'm a builder by nature. I don't just write code, I deploy it onto real hardware and make it work. That's what drives me. I'm passionate about building autonomy for robots, with a strong focus on perception and planning, while staying open to the full robotics stack."
          }
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.7 }}
          className="flex flex-col items-center justify-center gap-4 sm:flex-row"
        >
          <a
            href="#projects"
            className="group flex items-center gap-2 rounded-sm bg-accent-red px-8 py-3 font-mono text-sm font-medium tracking-wider text-accent-red-foreground uppercase transition-all hover:bg-accent-red/90"
          >
            View Projects
            <ExternalLink
              size={14}
              className="transition-transform group-hover:translate-x-0.5"
            />
          </a>
          <a
            href="#contact"
            className="group flex items-center gap-2 rounded-sm border border-border bg-transparent px-8 py-3 font-mono text-sm font-medium tracking-wider text-foreground uppercase transition-all hover:border-muted-foreground hover:bg-secondary"
          >
            Contact
          </a>
        </motion.div>

        {/* Telemetry-style decorative text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="mt-16 flex items-center justify-center gap-8 font-mono text-[10px] tracking-widest text-muted-foreground/40 uppercase"
        >
          <span>SYS:NOMINAL</span>
          <span className="h-px w-8 bg-border" />
          <span>LAT:40.7128</span>
          <span className="h-px w-8 bg-border" />
          <span>LNG:-74.0060</span>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ArrowDown size={16} className="text-muted-foreground" />
        </motion.div>
      </motion.div>
    </section>
  );
}

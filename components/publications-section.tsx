"use client";

import { motion } from "framer-motion";
import { FileText, ExternalLink, BookOpen } from "lucide-react";

interface Publication {
  title: string;
  authors: string;
  venue: string;
  year: string;
  type: "journal" | "conference";
  citations?: number;
  link?: string;
  description: string;
}

const publications: Publication[] = [
  {
    title:
      "Influence Maximization in Social Networks using discretized Harris' Hawks Optimization",
    authors: "Aryaman Rao et al.",
    venue: "Applied Soft Computing Journal",
    year: "2024",
    type: "journal",
    link: "https://www.sciencedirect.com/science/article/pii/S1568494623010554",
    description:
      "Applied bio-inspired optimization algorithms for maximizing influence propagation in online social networks.",
  },
  {
    title:
      "DQSSA: A Quantum-Inspired Solution for Maximizing Influence in Online Social Networks",
    authors: "Aryaman Rao et al.",
    venue: "AAAI Conference on Artificial Intelligence",
    year: "2024",
    type: "conference",
    link: "https://ojs.aaai.org/index.php/AAAI/article/view/30501",
    description:
      "Developed quantum-inspired algorithms for solving the influence maximization problem in large-scale social networks.",
  },
  {
    title:
      "COPD-FlowNet: Elevating Non-invasive COPD Diagnosis with CFD Simulations (Student Abstract)",
    authors: "Aryaman Rao et al.",
    venue: "AAAI Conference on Artificial Intelligence",
    year: "2024",
    type: "conference",
    link: "https://ojs.aaai.org/index.php/AAAI/article/view/30520",
    description:
      "Leveraged computational fluid dynamics simulations to improve non-invasive diagnosis of chronic obstructive pulmonary disease.",
  },
];

const typeColors = {
  journal: "text-accent-red border-accent-red/30",
  conference: "text-accent-blue border-accent-blue/30",
};

export function PublicationsSection() {
  return (
    <section id="publications" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="font-mono text-xs tracking-widest text-accent-red uppercase">
            04
          </span>
          <span className="h-px w-12 bg-accent-red" />
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Publications
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 flex items-center gap-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
        >
          Research & Publications
          <a
            href="https://scholar.google.com/citations?hl=en&user=Uy2KwikAAAAJ"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-sm border border-border/50 bg-secondary/30 px-3 py-1.5 transition-all hover:border-accent-blue hover:bg-accent-blue/10"
            title="View Google Scholar profile"
          >
            <BookOpen
              size={16}
              className="text-muted-foreground/60 group-hover:text-accent-blue transition-colors"
            />
            <span className="font-mono text-[10px] tracking-wider text-muted-foreground/60 group-hover:text-accent-blue transition-colors uppercase">
              Scholar
            </span>
          </a>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-12 text-base leading-relaxed text-muted-foreground"
        >
          Selected publications with{" "}
          <span className="text-accent-red font-semibold">60+ citations</span>{" "}
          in AI, optimization, and medical applications.
        </motion.p>

        {/* Publications list */}
        <div className="flex flex-col gap-6">
          {publications.map((pub, index) => (
            <motion.article
              key={pub.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group rounded-sm border border-border bg-card p-6 transition-all hover:border-muted-foreground/30 hover:bg-secondary/30"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="flex-1">
                  {/* Title */}
                  <div className="mb-2 flex items-start gap-3">
                    <FileText
                      size={18}
                      className="mt-1 shrink-0 text-muted-foreground"
                    />
                    {pub.link ? (
                      <a
                        href={pub.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-lg font-semibold leading-tight text-foreground hover:text-accent-red transition-colors cursor-pointer"
                      >
                        {pub.title}
                      </a>
                    ) : (
                      <h3 className="text-lg font-semibold leading-tight text-foreground group-hover:text-accent-red transition-colors">
                        {pub.title}
                      </h3>
                    )}
                  </div>

                  {/* Authors and venue */}
                  <p className="mb-2 ml-9 text-sm text-muted-foreground">
                    {pub.authors}
                  </p>
                  <p className="mb-3 ml-9 font-mono text-xs tracking-wider text-accent-blue">
                    {pub.venue} • {pub.year}
                  </p>

                  {/* Description */}
                  <p className="ml-9 text-sm leading-relaxed text-muted-foreground">
                    {pub.description}
                  </p>
                </div>

                {/* Metadata badges */}
                <div className="ml-9 flex flex-wrap gap-2 md:ml-0 md:flex-col md:items-end">
                  <span
                    className={`rounded-sm border px-3 py-1 font-mono text-[10px] uppercase tracking-wider ${
                      typeColors[pub.type]
                    }`}
                  >
                    {pub.type}
                  </span>
                  {pub.citations && (
                    <span className="rounded-sm border border-border bg-secondary px-3 py-1 font-mono text-[10px] tracking-wider text-muted-foreground">
                      {pub.citations}+ citations
                    </span>
                  )}
                  {pub.link && (
                    <a
                      href={pub.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1 rounded-sm border border-border bg-secondary px-3 py-1 font-mono text-[10px] tracking-wider text-muted-foreground transition-colors hover:border-accent-blue hover:text-accent-blue"
                    >
                      Link <ExternalLink size={10} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

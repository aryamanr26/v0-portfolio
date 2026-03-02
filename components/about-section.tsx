"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const affiliations = [
  {
    name: "University of Michigan",
    type: "university",
    logo: "/images/um-logo.png",
  },
  { name: "DTU", type: "university", logo: "/images/dtu_logo.png" },
  { name: "IIT Delhi", type: "university", logo: "/images/iit_delhi_logo.png" },
  { name: "MCity", type: "research", logo: "/images/mcity_logo.jpg" },
  { name: "Buyutech", type: "company", logo: "/images/buyutech_logo.jpg" },
  {
    name: "Shell Eco Marathon",
    type: "competition",
    logo: "/images/shell_logo.png",
  },
  { name: "VT Aero", type: "organization", logo: "/images/vtiaero_logo.jpeg" },
];

function AffiliationLogo({
  name,
  index,
  logo,
}: {
  name: string;
  index: number;
  logo?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="flex h-20 w-20 items-center justify-center rounded-sm border border-border bg-secondary/30 px-0 transition-colors hover:border-muted-foreground/30 hover:bg-secondary/60"
    >
      {logo ? (
        <Image
          src={logo}
          alt={name}
          width={64}
          height={64}
          className="h-16 w-16"
        />
      ) : (
        <span className="font-mono text-[11px] tracking-wider text-muted-foreground uppercase">
          {name}
        </span>
      )}
    </motion.div>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex items-center gap-4"
        >
          <span className="font-mono text-xs tracking-widest text-accent-red uppercase">
            01
          </span>
          <span className="h-px w-12 bg-accent-red" />
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            About
          </span>
        </motion.div>

        <div className="grid items-start gap-12 lg:grid-cols-5">
          {/* Photo column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative lg:col-span-2"
          >
            <div className="relative aspect-[3/4] w-full overflow-hidden rounded-sm">
              <Image
                src="/images/prof_pic2.jpg"
                alt="Robotics engineer working in the lab"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              {/* Red accent corner */}
              <div className="absolute top-0 left-0 h-16 w-px bg-accent-red" />
              <div className="absolute top-0 left-0 h-px w-16 bg-accent-red" />
              <div className="absolute right-0 bottom-0 h-16 w-px bg-accent-blue" />
              <div className="absolute right-0 bottom-0 h-px w-16 bg-accent-blue" />
            </div>
            {/* Telemetry overlay */}
            <div className="absolute -bottom-3 -right-3 rounded-sm border border-border bg-card px-3 py-1.5">
              <span className="font-mono text-[10px] tracking-wider text-muted-foreground">
                ENG_STATUS: <span className="text-accent-red">ACTIVE</span>
              </span>
            </div>
          </motion.div>

          {/* Bio column */}
          <div className="lg:col-span-3">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mb-6 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
            >
              Building autonomy from
              <span className="text-accent-blue">
                {" "}
                perception to deployment
              </span>
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="mb-8 space-y-4 text-base leading-relaxed text-muted-foreground"
            >
              <p>
                {
                  "I'm a robotics engineer with deep expertise in autonomous systems, field robotics, and end-to-end system integration. My work sits at the intersection of software engineering and physical systems \u2014 I design perception pipelines, implement planning algorithms, and deploy them on real hardware operating in unstructured environments."
                }
              </p>
              <p>
                {
                  "My background spans academic research and industry deployment, from developing SLAM and computer vision systems to building full autonomy stacks for field robots. I'm equally comfortable writing production-grade C++ and Python, configuring sensor suites, and debugging systems in the field at 2 AM."
                }
              </p>
              <p>
                {
                  "I believe the best robotics engineers understand the full stack \u2014 from the math behind the algorithms to the mud on the wheels."
                }
              </p>
            </motion.div>

            {/* Affiliations strip */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <span className="mb-4 block font-mono text-[11px] tracking-widest text-muted-foreground/60 uppercase">
                Affiliations
              </span>
              <div className="flex flex-wrap gap-2">
                {affiliations.map((aff, i) => (
                  <AffiliationLogo
                    key={aff.name}
                    name={aff.name}
                    index={i}
                    logo={aff.logo}
                  />
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

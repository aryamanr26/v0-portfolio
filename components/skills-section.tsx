"use client";

import { motion } from "framer-motion";

interface SkillCategory {
  title: string;
  accentColor: "red" | "blue" | "foreground" | "muted";
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Programming & Systems",
    accentColor: "red",
    skills: [
      "Languages: Python, C++, C, MATLAB",
      "Linux & Systems Programming",
      "Containerization & DevOps (Docker, CI/CD)",
      "Cloud & Infrastructure (AWS, GCP, Azure, OCI, Kubernetes)",
      "Embedded & Edge Platforms (Jetson, Arduino, Raspberry Pi)",
    ],
  },
  {
    title: "Machine Learning & AI",
    accentColor: "blue",
    skills: [
      "Deep Learning Frameworks (PyTorch, TensorFlow, JAX)",
      "Distributed Training & Scaling",
      "Model Optimization & Acceleration (CUDA, TensorRT)",
      "Foundation & Vision-Language Models",
      "Experiment Tracking & Reproducible ML Pipelines",
    ],
  },
  {
    title: "Robotics & Autonomous Systems",
    accentColor: "foreground",
    skills: [
      "Middleware & Autonomy Stacks (ROS, ROS2, Autoware)",
      "Perception & Multi-Sensor Fusion",
      "Localization & SLAM",
      "Motion Planning & Vehicle Control",
      "Reinforcement Learning for Robotics",
    ],
  },
  {
    title: "Simulation & Data",
    accentColor: "muted",
    skills: [
      "Autonomous Driving Simulators",
      "Closed-Loop Evaluation & Benchmarking",
      "Synthetic Data & Scenario Generation",
      "Multi-Modal Datasets & HD Maps",
      "Large-Scale Training & HPC Workflows",
    ],
  },
];

const accentMap = {
  red: "border-accent-red text-accent-red",
  blue: "border-accent-blue text-accent-blue",
  foreground: "border-foreground/40 text-foreground",
  muted: "border-muted-foreground/40 text-muted-foreground",
};

const dotMap = {
  red: "bg-accent-red",
  blue: "bg-accent-blue",
  foreground: "bg-foreground",
  muted: "bg-muted-foreground",
};

export function SkillsSection() {
  return (
    <section id="skills" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="font-mono text-xs tracking-widest text-accent-blue uppercase">
            05
          </span>
          <span className="h-px w-12 bg-accent-blue" />
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Skills
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
        >
          Technical Proficiency
        </motion.h2>

        <div className="grid gap-6 md:grid-cols-2">
          {skillCategories.map((category, catIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: catIndex * 0.1 }}
              className="rounded-sm border border-border bg-card p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <span
                  className={`h-2 w-2 rounded-full ${dotMap[category.accentColor]}`}
                />
                <h3
                  className={`font-mono text-sm tracking-wider uppercase ${accentMap[
                    category.accentColor
                  ]
                    .split(" ")
                    .slice(1)
                    .join(" ")}`}
                >
                  {category.title}
                </h3>
              </div>

              <div className="flex flex-col gap-2.5">
                {category.skills.map((skill, i) => (
                  <div key={skill} className="flex items-center gap-3">
                    <div className="h-px flex-1 bg-border" />
                    <span className="shrink-0 font-mono text-xs text-muted-foreground">
                      {skill}
                    </span>
                    <span className="font-mono text-[9px] text-muted-foreground/40">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

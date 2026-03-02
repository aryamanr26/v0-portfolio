"use client";

import { motion } from "framer-motion";

interface SkillCategory {
  title: string;
  accentColor: "red" | "blue" | "foreground" | "muted";
  skills: string[];
}

const skillCategories: SkillCategory[] = [
  {
    title: "Software Engineering",
    accentColor: "red",
    skills: [
      "C++ (14/17/20)",
      "Python",
      "Rust",
      "Git & CI/CD",
      "Docker & Kubernetes",
      "Unit & Integration Testing",
      "Code Review & Architecture",
      "Agile Development",
    ],
  },
  {
    title: "Robotics & Autonomy",
    accentColor: "blue",
    skills: [
      "ROS / ROS2",
      "SLAM & Localization",
      "Computer Vision",
      "Sensor Fusion",
      "Path Planning",
      "Motion Control",
      "State Estimation",
      "Behavior Trees",
    ],
  },
  {
    title: "Systems Engineering",
    accentColor: "foreground",
    skills: [
      "System Integration",
      "Sensor Calibration",
      "Hardware-Software Interface",
      "Field Testing & Validation",
      "Requirements Engineering",
      "Safety Analysis (FMEA)",
      "Technical Documentation",
      "Cross-functional Leadership",
    ],
  },
  {
    title: "Tools & Infrastructure",
    accentColor: "muted",
    skills: [
      "Linux / Ubuntu",
      "NVIDIA Jetson / GPU",
      "Gazebo / Unreal Engine",
      "OpenCV / PCL",
      "PyTorch / TensorRT",
      "Eigen / OSQP",
      "CAN Bus / Serial",
      "Cloud (AWS/GCP)",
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
          <span className="font-mono text-xs tracking-widest text-accent-blue uppercase">04</span>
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
                  className={`font-mono text-sm tracking-wider uppercase ${
                    accentMap[category.accentColor].split(" ").slice(1).join(" ")
                  }`}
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

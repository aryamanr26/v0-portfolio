"use client";

import { motion } from "framer-motion";

interface Experience {
  period: string;
  title: string;
  company: string;
  description: string;
  highlights: string[];
  techStack: string[];
}

const experiences: Experience[] = [
  {
    period: "2023 \u2014 Present",
    title: "Senior Robotics Engineer",
    company: "Autonomous Vehicle Startup",
    description:
      "Leading the autonomy team for off-road autonomous vehicles. Responsible for the full perception-to-control pipeline.",
    highlights: [
      "Architected the real-time perception stack processing 6 camera + 2 LiDAR inputs at 30Hz",
      "Reduced autonomous disengagement rate by 73% through improved planning algorithms",
      "Managed cross-functional team of 5 engineers across software, hardware, and testing",
    ],
    techStack: ["C++", "ROS2", "PyTorch", "CUDA"],
  },
  {
    period: "2021 \u2014 2023",
    title: "Robotics Software Engineer",
    company: "Field Robotics Lab",
    description:
      "Developed and deployed autonomous navigation systems for agricultural robots operating in GPS-denied environments.",
    highlights: [
      "Built visual-inertial SLAM system achieving 2cm accuracy over 8-hour missions",
      "Designed terrain classification network with 96% accuracy across 12 terrain types",
      "Led 500+ hours of field validation across 3 deployment sites",
    ],
    techStack: ["C++", "Python", "ROS2", "OpenCV"],
  },
  {
    period: "2019 \u2014 2021",
    title: "Research Engineer",
    company: "University Robotics Center",
    description:
      "Conducted research in multi-robot coordination and collaborative SLAM for exploration tasks in underground environments.",
    highlights: [
      "Published 3 papers in top robotics conferences (ICRA, IROS)",
      "Developed multi-agent exploration algorithm reducing coverage time by 40%",
      "Built custom sensor fusion framework for heterogeneous robot teams",
    ],
    techStack: ["Python", "C++", "ROS", "Gazebo"],
  },
  {
    period: "2018 \u2014 2019",
    title: "Perception Engineering Intern",
    company: "Autonomous Driving Company",
    description:
      "Developed 3D object detection models and contributed to the sensor calibration pipeline for a Level 4 autonomous driving program.",
    highlights: [
      "Improved 3D detection mAP by 12% through novel data augmentation strategies",
      "Automated extrinsic calibration reducing setup time from 4 hours to 20 minutes",
      "Contributed to safety-critical codebase with 100% test coverage requirement",
    ],
    techStack: ["Python", "TensorFlow", "C++", "Point Clouds"],
  },
];

export function ExperienceSection() {
  return (
    <section id="experience" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="font-mono text-xs tracking-widest text-accent-red uppercase">03</span>
          <span className="h-px w-12 bg-accent-red" />
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Experience
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
        >
          Career Timeline
        </motion.h2>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical line */}
          <div className="absolute top-0 left-0 h-full w-px bg-border md:left-[200px]" />

          <div className="flex flex-col gap-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={exp.period}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex flex-col gap-4 pl-8 md:flex-row md:gap-0 md:pl-0"
              >
                {/* Dot on timeline */}
                <div className="absolute top-1.5 left-0 md:left-[200px]">
                  <div className="flex h-3 w-3 -translate-x-1/2 items-center justify-center">
                    <div className={`h-2.5 w-2.5 rounded-full border-2 ${
                      index === 0
                        ? "border-accent-red bg-accent-red/30"
                        : "border-muted-foreground/40 bg-card"
                    }`} />
                  </div>
                </div>

                {/* Period label */}
                <div className="shrink-0 md:w-[200px] md:pr-12 md:text-right">
                  <span className="font-mono text-xs tracking-wider text-muted-foreground">
                    {exp.period}
                  </span>
                </div>

                {/* Content */}
                <div className="flex-1 md:pl-12">
                  <h3 className="text-lg font-semibold text-foreground">{exp.title}</h3>
                  <p className="mb-3 font-mono text-xs tracking-wider text-accent-blue">
                    {exp.company}
                  </p>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>

                  <ul className="mb-4 flex flex-col gap-2">
                    {exp.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-accent-red" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-1.5">
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-sm border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[10px] tracking-wider text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

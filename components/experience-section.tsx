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
    period: "Jan 2026 — Present",
    title: "Graduate Student Researcher",
    company: "University of Michigan Robotics Department",
    description: "Working on Vision-Language Models under Prof. Katie Skinner.",
    highlights: [],
    techStack: ["Vision-Language Models", "Deep Learning"],
  },
  {
    period: "Jun 2025 — Present",
    title: "Software Engineering Intern",
    company: "MCity – University of Michigan Transportation Research Institute",
    description:
      "Developing autonomy software for semi co-driving automotive systems in collaboration with Stellantis engineers.",
    highlights: [
      "Developed C++ ROS2 localization and trajectory planning modules for Autoware enabling closed-loop control with validated simulation (VI-grade and CARLA)",
      "Built synthetic data generation pipeline via Parallel Domain using lane-segmented HD maps to create diverse simulation scenarios with multi-modal (RGB, LiDAR, Radar) datasets",
      "Designed and implemented sensor calibration test rigs for 6-camera, 4-LiDAR setup and performed multi-sensor calibration and validation using open-source tools and MATLAB",
    ],
    techStack: ["C++", "ROS2", "Autoware", "CARLA", "VI-grade", "MATLAB"],
  },
  {
    period: "Jan 2025 — Jun 2025",
    title: "Robotics Researcher - PJTL",
    company: "VTI Aerospace @ MCity",
    description: "GPS-Free Visual Odometry system development for drones.",
    highlights: [
      "Developed a scalable GPS-free visual odometry pipeline using an iPhone-based sensor payload, including Ardupilot IMU calibration, custom ROS2 drivers, and synchronized indoor–outdoor data collection (30 FPS, 1080p) on Ubuntu 22.04 WSL",
      "Processed and calibrated the custom dataset using OpenCV, and successfully deployed ORB-SLAM3 for real-time pose estimation",
    ],
    techStack: [
      "ROS2",
      "OpenCV",
      "ORB-SLAM3",
      "Python",
      "Ubuntu",
      "IMU Calibration",
    ],
  },
  {
    period: "Jan 2025 — Apr 2025",
    title: "Graduate Student Researcher",
    company: "University of Michigan Robotics Department",
    description:
      "Learning-Based Planners with Reinforcement Learning under Prof. Necmiye Ozay.",
    highlights: [
      "Developed hierarchical control policies by combining Reinforcement Learning (TD3, SAC) with Model Predictive Control (MPC) to solve continuous-control DeepMind Control Suite tasks in MuJoCo, and built a custom DeepMind Control → Gym interface in Python to support RL experimentation",
      "Applied model-based RL concepts to improve stability, sample efficiency, and controller interpretability across locomotion and manipulation tasks",
    ],
    techStack: [
      "Reinforcement Learning",
      "TD3",
      "SAC",
      "MPC",
      "MuJoCo",
      "Python",
    ],
  },
  {
    period: "Aug 2024 — Dec 2024",
    title: "ADAS Engineer",
    company: "Buyutech (Techlabs at MCity)",
    description:
      "Built and deployed real-time perception systems for autonomous vehicles using stereo vision and depth estimation.",
    highlights: [
      "Assembled and configured stereo-camera calibrated setup with Stereolabs ZEDX cameras and Jetson Orin for real-time depth estimation",
      "Performed hardware bring-up, debugging, and validation of multi-sensor synchronization on-vehicle at MCity",
      "Achieved 22ms inference time with 1.57% error on optimized stereo-matching model using AWS EC2 Linux",
    ],
    techStack: [
      "Stereolabs ZEDX",
      "Jetson Orin",
      "AWS EC2",
      "Python",
      "Computer Vision",
    ],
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
          <span className="font-mono text-xs tracking-widest text-accent-red uppercase">
            03
          </span>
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
                    <div
                      className={`h-2.5 w-2.5 rounded-full border-2 ${
                        index === 0
                          ? "border-accent-red bg-accent-red/30"
                          : "border-muted-foreground/40 bg-card"
                      }`}
                    />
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
                  <h3 className="text-lg font-semibold text-foreground">
                    {exp.title}
                  </h3>
                  <p className="mb-3 font-mono text-xs tracking-wider text-accent-blue">
                    {exp.company}
                  </p>
                  <p className="mb-4 text-sm leading-relaxed text-muted-foreground">
                    {exp.description}
                  </p>

                  <ul className="mb-4 flex flex-col gap-2">
                    {exp.highlights.map((h, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-muted-foreground"
                      >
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

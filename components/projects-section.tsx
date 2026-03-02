"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { ChevronRight, X, Play } from "lucide-react";

interface Project {
  id: string;
  title: string;
  subtitle: string;
  image: string;
  mediaType: "image" | "gif" | "video";
  gifUrl?: string;
  videoUrl?: string;
  problem: string;
  role: string;
  techStack: string[];
  results: string;
}

const projects: Project[] = [
  {
    id: "vla-models",
    title: "Efficient Vision-Language-Action Models for Autonomous Driving",
    subtitle: "Optimizing VLA models for real-time autonomous driving",
    image: "/images/vla_tome.png",
    mediaType: "image",
    problem:
      "State-of-the-art VLA models like SimLingo and ReCogDrive are computationally expensive, making real-time deployment challenging for autonomous driving applications.",
    role: "Integrated training-free Token Merging (ToMe) technique into VLA models and evaluated performance on Bench2Drive and NAVSIM benchmarks using 4 GPUs with synchronized parallel evaluation.",
    techStack: ["PyTorch", "CUDA", "Bench2Drive", "NAVSIM", "Token Merging"],
    results:
      "Achieved up to 60% reduction in inference GFLOPs with significant latency and memory savings. Quantified efficiency-safety tradeoff showing ~10% relative PDMS drop on average.",
  },
  {
    id: "steering-handoff",
    title: "Steering Handoff Mechanism with Autoware",
    subtitle: "Emergency handoff between autonomous and manual control in semi L3 co-driving",
    image: "/images/autoware-proj.png",
    mediaType: "image",
    problem:
      "Developing safe and seamless handoff mechanisms between autonomous and manual control requires robust localization, trajectory planning, and closed-loop control validation in complex driving scenarios.",
    role: "Developed C++ ROS2 localization and trajectory (lateral/longitudinal) planning modules for a semi co-driving automotive system in Autoware, enabling closed-loop control with validated simulation; collaborated with Stellantis engineers.",
    techStack: [
      "C++",
      "ROS2",
      "Autoware",
      "VI-grade",
      "CARLA",
      "Localization",
      "Trajectory Planning",
    ],
    results:
      "Achieved validated control handoff mechanisms with closed-loop simulation testing in both VI-grade and CARLA environments for safe autonomous-to-manual transitions.",
  },
  {
    id: "vlp-model",
    title: "End-to-End Vision-Language Driving Planning Model",
    subtitle: "4-D transformer-based planner using 360° images",
    image: "/images/waymo_planner.png",
    mediaType: "image",
    problem:
      "Real-world driving requires understanding complex scenes from multi-view images and predicting future agent trajectories for safe navigation planning.",
    role: "Developed a transformer-based planner using CLIP backbone for multimodal fusion (Depth, Temporal, BEV) and Qwen for LLM-based reasoning. Optimized architecture using CUDA/TensorRT on SLURM cluster.",
    techStack: [
      "PyTorch",
      "CLIP",
      "Qwen",
      "TensorRT",
      "CUDA",
      "SLURM",
      "Waymo Dataset",
    ],
    results:
      "Built a multimodal planning pipeline processing 1TB+ of real-world driving data, predicting 5-second future agent trajectories autoregressively with improved scene understanding.",
  },
  {
    id: "motion-planning",
    title: "Motion Planning Performance Analysis for Autonomous Robots",
    subtitle: "Benchmarking sampling-based planners",
    image: "/images/motion-planning-analysis.png",
    mediaType: "image",
    problem:
      "Understanding trade-offs between different sampling-based motion planners in obstacle-dense environments is crucial for selecting appropriate algorithms for robotic applications.",
    role: "Empirically evaluated RRT-connect, RRT*, Informed RRT*, BiRRT*, and PRM* on a 6-DOF robotic arm. Built unified benchmarking pipeline with joint-space and task-space metrics.",
    techStack: ["Python", "C++", "RRT", "PRM", "MoveIt", "OMPL"],
    results:
      "Analyzed trade-offs in planning time, path optimality, and smoothness. Implemented shortcut-based trajectory smoothing for improved path quality.",
  },
  {
    id: "super-mvo",
    title: "SuPerMVO: Monocular Visual Odometry",
    subtitle: "Learning-based visual odometry with loop closure",
    image: "/images/super_mvo1.png",
    mediaType: "image",
    problem:
      "Traditional ORB-based visual odometry pipelines suffer from drift and require robust loop closure for long-term localization accuracy.",
    role: "Built monocular VO pipeline using SuperPoint and SuperGlue for keypoint extraction and matching. Integrated GTSAM for loop closure and pose graph optimization.",
    techStack: [
      "Python",
      "OpenCV",
      "SuperPoint",
      "SuperGlue",
      "GTSAM",
      "KITTI",
    ],
    results:
      "Improved pose accuracy and computation by 6-7% over benchmark ORB-based pipelines on KITTI dataset with efficient loop closure detection.",
  },
  {
    id: "shell-eco-marathon",
    title: "Shell Eco Marathon Vehicle Engineering",
    subtitle: "Urban Concept category electric vehicle design and optimization",
    image: "/images/shell_eco_marathon.jpg",
    mediaType: "image",
    problem:
      "Designing an ultra-efficient electric vehicle requires optimizing aerodynamics, energy systems, and control strategies to minimize energy consumption over extended urban driving routes.",
    role: "Led vehicle design and energy systems integration for Urban Concept category. Optimized battery management system and implemented real-time energy monitoring software.",
    techStack: [
      "CAD",
      "MATLAB",
      "CAN Bus",
      "Battery Management",
      "Vehicle Dynamics",
    ],
    results:
      "Competed in Shell Eco Marathon showcasing efficient vehicle design principles and innovative energy management strategies for sustainable transportation.",
  },
];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: Project;
  index: number;
  onSelect: () => void;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onSelect}
      className="group cursor-pointer overflow-hidden rounded-sm border border-border bg-card transition-all hover:border-muted-foreground/30"
    >
      {/* Media container */}
      <div className="relative aspect-video w-full overflow-hidden">
        {/* Show GIF on hover if available */}
        {project.mediaType === "gif" && project.gifUrl && isHovered ? (
          <img
            src={project.gifUrl}
            alt={project.title}
            className="h-full w-full object-cover"
          />
        ) : project.mediaType === "video" && project.videoUrl && isHovered ? (
          <video
            src={project.videoUrl}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover"
          />
        ) : (
          <Image
            src={project.image}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        )}

        {/* Media type badge */}
        <div className="absolute top-3 right-3 flex items-center gap-1.5 rounded-sm bg-background/80 px-2 py-1 backdrop-blur-sm">
          {project.mediaType === "video" && (
            <Play size={10} className="text-accent-red" />
          )}
          <span className="font-mono text-[9px] tracking-wider text-muted-foreground uppercase">
            {project.mediaType}
          </span>
        </div>

        {/* Hover overlay */}
        <div className="absolute inset-0 flex items-center justify-center bg-background/60 opacity-0 transition-opacity group-hover:opacity-100">
          <span className="flex items-center gap-2 font-mono text-xs tracking-wider text-foreground uppercase">
            View Details <ChevronRight size={14} />
          </span>
        </div>
      </div>

      {/* Card content */}
      <div className="p-5">
        <h3 className="mb-1 text-lg font-semibold tracking-tight text-foreground">
          {project.title}
        </h3>
        <p className="mb-4 text-sm text-muted-foreground">{project.subtitle}</p>
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-sm border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[10px] tracking-wider text-muted-foreground"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 4 && (
            <span className="rounded-sm border border-border bg-secondary/50 px-2 py-0.5 font-mono text-[10px] tracking-wider text-muted-foreground">
              +{project.techStack.length - 4}
            </span>
          )}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectDetail({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-background/90 px-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.3 }}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-sm border border-border bg-card"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 rounded-sm bg-background/80 p-2 text-muted-foreground transition-colors hover:text-foreground"
          aria-label="Close project details"
        >
          <X size={16} />
        </button>

        {/* Media */}
        <div className="relative aspect-video w-full">
          {project.mediaType === "video" && project.videoUrl ? (
            <video
              src={project.videoUrl}
              autoPlay
              muted
              loop
              playsInline
              controls
              className="h-full w-full object-cover"
            />
          ) : project.mediaType === "gif" && project.gifUrl ? (
            <img
              src={project.gifUrl}
              alt={project.title}
              className="h-full w-full object-cover"
            />
          ) : (
            <Image
              src={project.image}
              alt={project.title}
              fill
              className="object-cover"
              sizes="100vw"
            />
          )}
        </div>

        {/* Detail content */}
        <div className="p-6 md:p-8">
          <h3 className="mb-2 text-2xl font-bold tracking-tight text-foreground">
            {project.title}
          </h3>
          <p className="mb-6 text-sm text-muted-foreground">
            {project.subtitle}
          </p>

          <div className="grid gap-6 md:grid-cols-2">
            <div>
              <h4 className="mb-2 font-mono text-[11px] tracking-widest text-accent-red uppercase">
                Problem
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.problem}
              </p>
            </div>
            <div>
              <h4 className="mb-2 font-mono text-[11px] tracking-widest text-accent-blue uppercase">
                My Role
              </h4>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {project.role}
              </p>
            </div>
          </div>

          <div className="mt-6">
            <h4 className="mb-2 font-mono text-[11px] tracking-widest text-foreground/60 uppercase">
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-border bg-secondary px-3 py-1 font-mono text-xs text-muted-foreground"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6">
            <h4 className="mb-2 font-mono text-[11px] tracking-widest text-foreground/60 uppercase">
              Results
            </h4>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {project.results}
            </p>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative px-6 py-24 md:py-32">
      <div className="mx-auto max-w-6xl">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="mb-6 flex items-center gap-4"
        >
          <span className="font-mono text-xs tracking-widest text-accent-blue uppercase">
            02
          </span>
          <span className="h-px w-12 bg-accent-blue" />
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Projects
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-12 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
        >
          Research & Projects
        </motion.h2>

        {/* Projects grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelect={() => setSelectedProject(project)}
            />
          ))}
        </div>
      </div>

      {/* Project detail modal */}
      <AnimatePresence>
        {selectedProject && (
          <ProjectDetail
            project={selectedProject}
            onClose={() => setSelectedProject(null)}
          />
        )}
      </AnimatePresence>
    </section>
  );
}

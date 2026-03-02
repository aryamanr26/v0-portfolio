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
    id: "autonomous-nav",
    title: "Off-Road Autonomous Navigation",
    subtitle: "End-to-end autonomy for unstructured terrain",
    image: "/images/project-autonomous-nav.jpg",
    mediaType: "gif",
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExcnI3Z2F5d2VqbGN1aGR0eHNnOGRkbTJseDRuamg0MXlhbWFpYjY3aiZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/l0HlNQ03J5JR3bIkM/giphy.gif",
    problem:
      "Agricultural robots needed reliable navigation across muddy fields, steep grades, and variable terrain without GPS in dense canopy environments.",
    role: "Lead systems engineer responsible for the full autonomy stack: LiDAR-based SLAM, terrain classification, path planning, and motor control integration.",
    techStack: ["C++", "ROS2", "LiDAR SLAM", "Python", "PyTorch", "CAN Bus"],
    results:
      "Achieved 98.3% autonomous mission completion rate across 500+ hours of field testing. Reduced manual intervention by 85% compared to previous generation.",
  },
  {
    id: "perception",
    title: "Multi-Modal Perception Pipeline",
    subtitle: "Fusing camera, LiDAR, and radar for robust detection",
    image: "/images/project-perception.jpg",
    mediaType: "video",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerMeltdowns.mp4",
    problem:
      "Existing single-sensor perception systems failed in adverse weather conditions, leading to critical detection gaps for autonomous delivery vehicles.",
    role: "Perception engineer designing and implementing the sensor fusion architecture, calibration pipeline, and real-time inference engine.",
    techStack: ["Python", "C++", "TensorRT", "CUDA", "ROS2", "OpenCV"],
    results:
      "Improved object detection accuracy by 34% in rain/fog conditions. Reduced false positive rate by 62%. System runs at 30Hz on embedded NVIDIA platform.",
  },
  {
    id: "planning",
    title: "Real-Time Motion Planning",
    subtitle: "Constraint-aware trajectory optimization",
    image: "/images/project-planning.jpg",
    mediaType: "gif",
    gifUrl: "https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExaGhpZjFqeXhhOTd0bGswcXF3cXdxYm8zd2kzanBiOGN3OXc3OW9seSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/3o7TKtsBMoMXniTlsc/giphy.gif",
    problem:
      "Traditional planners could not handle the dynamic obstacles and tight time constraints required for autonomous vehicles operating in crowded warehouse environments.",
    role: "Algorithm developer and integrator. Designed a hybrid planning approach combining lattice-based search with optimization-based trajectory refinement.",
    techStack: ["C++17", "Eigen", "OSQP", "ROS2", "Gazebo", "Python"],
    results:
      "Planning cycle time reduced from 200ms to 12ms. Zero collisions over 10,000+ planning cycles in live deployment. Handles up to 30 dynamic obstacles simultaneously.",
  },
  {
    id: "field-robot",
    title: "Agricultural Field Robot Platform",
    subtitle: "Hardware-software co-design for crop monitoring",
    image: "/images/project-field-robot.jpg",
    mediaType: "image",
    problem:
      "Farmers needed an affordable, autonomous scouting platform that could operate in row crops without damaging plants or requiring specialized operators.",
    role: "Full-stack robotics engineer. Led mechanical integration, sensor selection, embedded software development, and field validation campaigns.",
    techStack: ["ROS2", "C++", "Python", "Docker", "STM32", "GPS-RTK"],
    results:
      "Deployed 12 units across 3 farms. Covered 2,000+ acres autonomously. Platform cost 60% less than comparable commercial solutions.",
  },
  {
    id: "simulation",
    title: "Digital Twin Simulation Framework",
    subtitle: "High-fidelity sim-to-real transfer for autonomy testing",
    image: "/images/project-simulation.jpg",
    mediaType: "video",
    videoUrl: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4",
    problem:
      "Physical testing of autonomous systems was expensive and slow. Engineers needed a simulation environment that accurately predicted real-world performance.",
    role: "Simulation infrastructure lead. Built the physics engine integration, sensor simulation models, and automated regression testing framework.",
    techStack: ["Unreal Engine", "C++", "Python", "Docker", "CI/CD", "ROS2"],
    results:
      "95% sim-to-real correlation for perception metrics. Reduced physical testing time by 70%. Enabled 1000x faster scenario iteration for edge cases.",
  },
  {
    id: "slam",
    title: "Visual-Inertial SLAM System",
    subtitle: "GPS-denied localization for indoor robots",
    image: "/images/project-slam.jpg",
    mediaType: "image",
    problem:
      "Indoor service robots required centimeter-level localization without external infrastructure like beacons or markers in dynamic, feature-sparse environments.",
    role: "Algorithm engineer. Implemented visual-inertial odometry, loop closure detection, and map management for long-duration autonomous operation.",
    techStack: ["C++", "OpenCV", "g2o", "IMU Fusion", "ROS2", "ONNX"],
    results:
      "Achieved 2.1cm mean localization error over 8-hour continuous operation. Robust to 40% of visual features being occluded. Real-time on ARM processors.",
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
          {project.mediaType === "video" && <Play size={10} className="text-accent-red" />}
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
          <p className="mb-6 text-sm text-muted-foreground">{project.subtitle}</p>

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

          <div className="mt-6 rounded-sm border border-accent-red/20 bg-accent-red/5 p-4">
            <h4 className="mb-2 font-mono text-[11px] tracking-widest text-accent-red uppercase">
              Results & Impact
            </h4>
            <p className="text-sm leading-relaxed text-foreground/80">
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
          <span className="font-mono text-xs tracking-widest text-accent-blue uppercase">02</span>
          <span className="h-px w-12 bg-accent-blue" />
          <span className="font-mono text-xs tracking-widest text-muted-foreground uppercase">
            Projects
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-4 text-3xl font-bold tracking-tight text-foreground md:text-4xl"
        >
          Selected Work
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="mb-12 max-w-xl text-base text-muted-foreground"
        >
          Real-world robotics projects spanning perception, planning, and full-system deployment. Click any card to explore the details.
        </motion.p>

        {/* Projects grid */}
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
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

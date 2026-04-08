"use client";

import { motion } from "framer-motion";
import { projects } from "@/constants/data";
import { ExternalLink, Workflow, Lightbulb, Code2 } from "lucide-react";
import { useState } from "react";
import { FaGithub } from "react-icons/fa";

export function Projects() {
  return (
    <section id="projects" className="py-24 scroll-mt-16 border-t border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Featured Projects</h2>
          <div className="h-1 w-12 bg-primary rounded" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}

function ProjectCard({ project, index }: { project: typeof projects[0], index: number }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative flex flex-col h-[450px] overflow-hidden rounded-xl border border-border bg-card hover:border-primary/50 transition-colors focus-within:outline-none"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Base Info (Always visible or shifts up slightly) */}
      <div className="absolute inset-x-0 top-0 p-6 z-10 bg-card/80 backdrop-blur-sm border-b border-border/10">
        <h3 className="text-2xl font-bold mb-2 tracking-tight group-hover:text-primary transition-colors">
          {project.title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2 leading-relaxed">
          {project.problemStatement}
        </p>
      </div>

      {/* Hover Reveal Content */}
      <motion.div 
        className="absolute inset-0 pt-[120px] pb-6 px-6 overflow-y-auto custom-scrollbar z-0 flex flex-col bg-card"
        initial={false}
        animate={{ 
          opacity: isHovered ? 1 : 0, 
          y: isHovered ? 0 : 20,
          pointerEvents: isHovered ? "auto" : "none"
        }}
        transition={{ duration: 0.3, ease: "easeOut" }}
      >
        <div className="space-y-6 flex-grow">
          {/* Solution */}
          <div>
            <h4 className="text-sm font-semibold flex items-center gap-2 mb-2 text-foreground">
              <Lightbulb className="h-4 w-4 text-amber-500" />
              Solution
            </h4>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {project.solution}
            </p>
          </div>

          {/* Advanced Concept */}
          <div>
            <h4 className="text-sm font-semibold flex items-center gap-2 mb-2 text-foreground">
              <Workflow className="h-4 w-4 text-blue-500" />
              Advanced Concept
            </h4>
            <div className="p-3 rounded-md bg-muted/50 border border-border/50 text-sm text-foreground">
              {project.advancedConcept}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h4 className="text-sm font-semibold flex items-center gap-2 mb-3 text-foreground">
              <Code2 className="h-4 w-4 text-green-500" />
              Tech Stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map(tech => (
                <span key={tech} className="px-2 py-1 text-xs font-medium rounded-sm bg-primary/10 text-primary">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Action Links */}
        <div className="flex items-center gap-4 pt-6 mt-6 border-t border-border/50 shrink-0">
          {project.githubUrl && (
            <a 
              href={project.githubUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors text-muted-foreground"
            >
              <FaGithub className="h-4 w-4" />
              Source Code
            </a>
          )}
          {project.liveUrl && (
            <a 
              href={project.liveUrl} 
              target="_blank" 
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm font-medium hover:text-primary transition-colors text-muted-foreground"
            >
              <ExternalLink className="h-4 w-4" />
              Live Demo
            </a>
          )}
        </div>
      </motion.div>

      {/* Initial Non-Hover State (Empty Space filling + hint) */}
      <motion.div 
        className="absolute inset-0 pt-[120px] p-6 flex flex-col justify-end pointer-events-none"
        animate={{ opacity: isHovered ? 0 : 1 }}
        transition={{ duration: 0.2 }}
      >
        <div className="flex justify-between items-end w-full">
          <div className="flex flex-wrap gap-2 max-w-[70%]">
             {project.techStack.slice(0, 3).map(tech => (
                <span key={tech} className="px-2 py-1 text-xs font-medium rounded-md bg-muted text-muted-foreground">
                  {tech}
                </span>
              ))}
              {project.techStack.length > 3 && (
                <span className="px-2 py-1 text-xs font-medium rounded-md bg-transparent text-muted-foreground">
                  +{project.techStack.length - 3} more
                </span>
              )}
          </div>
          <span className="text-xs text-primary font-medium flex items-center gap-1 group-hover:underline">
            Hover for details
            <ArrowRightIcon className="h-3 w-3" />
          </span>
        </div>
      </motion.div>

    </motion.div>
  );
}

function ArrowRightIcon(props: React.ComponentProps<"svg">) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M5 12h14" />
      <path d="m12 5 7 7-7 7" />
    </svg>
  );
}

"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/constants/data";
import { ArrowRight, Mail } from "lucide-react";
import { FaGithub } from "react-icons/fa";


export function Hero() {
  return (
    <section id="hero" className="min-h-[85vh] flex flex-col justify-center pt-20 pb-16">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="max-w-3xl"
      >
        <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          {personalInfo.role}
        </span>
        
        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-bold tracking-tight mb-6">
          {personalInfo.positioningStatement}
        </h1>
        
        <p className="text-lg sm:text-xl text-muted-foreground mb-10 max-w-2xl leading-relaxed">
          {personalInfo.credibilityIndicator}
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <a
            href="#projects"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors"
          >
            View Projects
            <ArrowRight className="h-4 w-4" />
          </a>
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md bg-muted text-foreground font-medium hover:bg-muted/80 transition-colors"
          >
            <FaGithub className="h-4 w-4" />
            GitHub
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-md border border-border bg-transparent text-foreground font-medium hover:bg-accent transition-colors hidden sm:flex"
          >
            <Mail className="h-4 w-4" />
            Contact
          </a>
        </div>
      </motion.div>
    </section>
  );
}

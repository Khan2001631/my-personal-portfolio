"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/constants/data";

export function About() {
  return (
    <section id="about" className="py-24 scroll-mt-16 border-t border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="grid md:grid-cols-[1fr_2fr] gap-12 items-start">
          <div>
            <h2 className="text-3xl font-bold tracking-tight mb-4">About Me</h2>
            <div className="h-1 w-12 bg-primary rounded" />
          </div>
          
          <div className="prose prose-neutral dark:prose-invert">
            <p className="text-lg text-muted-foreground leading-relaxed">
              {personalInfo.aboutText}
            </p>
          </div>
        </div>
      </motion.div>
    </section>
  );
}

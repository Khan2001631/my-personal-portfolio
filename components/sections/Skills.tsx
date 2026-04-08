"use client";

import { motion } from "framer-motion";
import { skills } from "@/constants/data";

export function Skills() {
  return (
    <section id="skills" className="py-24 scroll-mt-16 border-t border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Skills & Expertise</h2>
          <div className="h-1 w-12 bg-primary rounded" />
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {skills.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="p-6 rounded-xl border border-border/50 bg-card/50"
            >
              <h3 className="text-lg font-semibold mb-6 flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                {category.title}
              </h3>
              
              <div className="flex flex-col gap-3">
                {category.skills.map((skill) => (
                  <div key={skill} className="flex items-center justify-between">
                    <span className="text-muted-foreground font-medium">{skill}</span>
                    <div className="h-px flex-1 bg-border/50 mx-4 opacity-50" />
                    <div className="h-1.5 w-1.5 rounded-full bg-primary/30" />
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

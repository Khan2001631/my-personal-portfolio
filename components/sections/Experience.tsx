"use client";

import { motion } from "framer-motion";
import { experiences } from "@/constants/data";

export function Experience() {
  return (
    <section id="experience" className="py-24 scroll-mt-16 border-t border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
      >
        <div className="mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">Experience</h2>
          <div className="h-1 w-12 bg-primary rounded" />
        </div>

        <div className="space-y-12">
          {experiences.map((exp, index) => (
            <motion.div 
              key={exp.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative pl-8 md:pl-0"
            >
              <div className="md:grid md:grid-cols-[1fr_3fr] gap-8">
                {/* Timeline metadata */}
                <div className="mb-4 md:mb-0 text-sm mt-1">
                  <span className="text-muted-foreground font-medium block">
                    {exp.period}
                  </span>
                  <span className="text-foreground font-semibold mt-1 block">
                    {exp.company}
                  </span>
                </div>
                
                {/* Content */}
                <div className="relative">
                  {/* Timeline dot */}
                  <div className="absolute -left-10 md:-left-[2.5rem] top-1.5 h-3 w-3 rounded-full bg-border border-2 border-background" />
                  {/* Timeline line */}
                  {index !== experiences.length - 1 && (
                    <div className="absolute -left-[2.1rem] md:-left-[2.15rem] top-4 bottom-[-3rem] w-[2px] bg-border" />
                  )}

                  <h3 className="text-xl font-bold mb-4">{exp.role}</h3>
                  <ul className="space-y-3 mb-6">
                    {exp.impact.map((point, i) => (
                      <li key={i} className="text-muted-foreground flex gap-3 text-base">
                        <span className="text-primary/50 mt-1.5 text-[10px]">▶</span>
                        <span className="leading-relaxed">{point}</span>
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-2">
                    {exp.techUsed.map((tech) => (
                      <span 
                        key={tech} 
                        className="px-2.5 py-1 rounded bg-muted/50 border border-border/50 text-xs font-medium text-muted-foreground"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}

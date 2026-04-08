"use client";

import { motion } from "framer-motion";
import { personalInfo } from "@/constants/data";
import { Mail, Send } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 scroll-mt-16 border-t border-border/50">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="max-w-2xl mx-auto text-center"
      >
        <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary text-sm font-medium mb-6">
          What&apos;s Next?
        </span>
        
        <h2 className="text-4xl font-bold tracking-tight mb-6">Get In Touch</h2>
        
        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
          I&apos;m currently open to new opportunities. Whether you have a question, a project idea, or just want to say hi, I&apos;ll try my best to get back to you!
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="inline-flex items-center justify-center gap-2 px-8 py-4 rounded-md bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors text-lg"
        >
          <Mail className="h-5 w-5" />
          Say Hello
        </a>
      </motion.div>
    </section>
  );
}

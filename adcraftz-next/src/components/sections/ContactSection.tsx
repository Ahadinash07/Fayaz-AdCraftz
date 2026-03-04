"use client";

import { motion } from "framer-motion";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import FormSection from "./FormSection";

export function ContactSection() {

  return (
    <section id="contact" className="py-14 lg:py-18 relative overflow-hidden bg-gradient-to-br from-primary/5 via-accent/3 to-teal/5">
      {/* Background */}
      <motion.div
        className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl"
        animate={{
          scale: [1, 1.2, 1],
          x: [-20, 20, -20],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute top-0 right-0 w-96 h-96 bg-purple/10 rounded-full blur-3xl"
        animate={{
          scale: [1.2, 1, 1.2],
          x: [20, -20, 20],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="section-container relative z-10">
        {/* Header */}
        <ScrollReveal className="text-center max-w-3xl mx-auto mb-16">
          {/* <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm text-primary mb-6">
            Get In Touch
          </div> */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold mb-6">
            Looking for the Best Digital Marketing Agency in Hyderabad?
          </h2>
          <p className="text-lg text-muted-foreground">
            Let&apos;s discuss how we can help your business grow. Fill out the form
            and we&apos;ll get back to you within 24 hours.
          </p>
        </ScrollReveal>

        {/* Form Section */}
        <FormSection />
      </div>
    </section>
  );
}

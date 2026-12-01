"use client";

import { motion } from "motion/react";
import { StarsBackgroundDemo } from "@/components/demo-components-backgrounds-stars";
import { GoldTitle, GrayTitle } from "@/components/reusables";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function CTASection() {
  return (
    <section className="relative z-10 pb-28 max-w-5xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="relative border border-amber-400/20 rounded-3xl px-6 sm:px-16 py-20 bg-gradient-to-br from-amber-400/[0.04] via-transparent to-transparent text-center overflow-hidden"
      >
        <StarsBackgroundDemo />

        {/* Decorative glow */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[500px] h-[200px] bg-amber-400/[0.06] blur-[100px] pointer-events-none" />

        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="font-serif relative text-4xl md:text-5xl leading-tight tracking-tight mb-4"
        >
          <GrayTitle>Your next interview</GrayTitle>
          <br />
          <GoldTitle>starts here</GoldTitle>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="relative text-stone-400 font-light text-sm sm:text-base mb-11 max-w-md mx-auto"
        >
          Join thousands of engineers already levelling up on HireMind.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link href="/onboarding" className="relative">
            <Button variant="gold" size="hero">
              Get started
            </Button>
          </Link>

          <Link href="/explore" className="relative">
            <Button variant="outline" size="hero">
              Browse Interviewers →
            </Button>
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}

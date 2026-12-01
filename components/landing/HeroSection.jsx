"use client";

import { motion } from "motion/react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { GoldTitle, GrayTitle } from "@/components/reusables";
import { AVATARS } from "@/lib/data";
import { CodeDemo } from "@/components/demo-components-animate-code";
import Image from "next/image";
import Link from "next/link";

const fadeUp = {
  hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.6,
      delay: i * 0.12,
      ease: [0.25, 0.46, 0.45, 0.94],
    },
  }),
};

export default function HeroSection() {
  return (
    <section className="relative min-h-screen grid grid-cols-1 lg:grid-cols-5 px-4 sm:px-8 pt-28 sm:pt-36 pb-20 overflow-hidden">
      {/* Background ambient glow */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[600px] rounded-full bg-amber-500/[0.04] blur-[120px]" />
        <div className="absolute top-0 left-1/4 w-[400px] h-[400px] rounded-full bg-amber-400/[0.03] blur-[100px]" />
      </div>

      {/* LEFT — Text content */}
      <div className="col-span-full lg:col-span-3 flex flex-col items-center lg:items-start justify-center text-center lg:text-left z-10">
        <motion.div
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
        >
          <Badge variant="gold" className="mb-6">
            ✨ Powered by AI — Now in Beta
          </Badge>
        </motion.div>

        <motion.h1
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="font-serif text-5xl sm:text-6xl lg:text-7xl tracking-tighter max-w-4xl leading-[1.05]"
        >
          <GrayTitle>Ace your next interview</GrayTitle>
          <br />
          <GoldTitle>with real experts</GoldTitle>
        </motion.h1>

        <motion.p
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-sm sm:text-base md:text-lg text-stone-400 max-w-xl mt-6 leading-relaxed"
        >
          Book 1:1 mock interviews with senior engineers from top companies.
          Get AI-powered feedback, role-specific questions, and the confidence
          to land your dream job.
        </motion.p>

        <motion.div
          custom={3}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex flex-wrap justify-center lg:justify-start gap-3 mt-10"
        >
          <Link href="/onboarding">
            <Button variant="gold" size="hero" className="animate-pulse-glow">
              Get started
            </Button>
          </Link>

          <Link href="/explore">
            <Button variant="outline" size="hero">
              Browse Interviewers →
            </Button>
          </Link>
        </motion.div>

        {/* Social proof */}
        <motion.div
          custom={4}
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="flex items-center gap-3 sm:gap-4 mt-10 sm:mt-14"
        >
          <div className="flex">
            {AVATARS.map((av, i) => (
              <div
                key={i}
                className={`w-9 h-9 rounded-full border-2 border-[#0a0a0b] overflow-hidden ring-1 ring-white/5 ${
                  i > 0 ? "-ml-2.5" : ""
                }`}
              >
                <Image
                  src={av.src}
                  alt="user avatar"
                  width={36}
                  height={36}
                  className="w-full h-full object-cover"
                />
              </div>
            ))}
          </div>

          <p className="text-sm text-stone-500">
            <strong className="text-stone-300 font-medium">
              2,400+ engineers
            </strong>{" "}
            cracked FAANG interviews via HireMind
          </p>
        </motion.div>
      </div>

      {/* RIGHT — Code animation */}
      <motion.div
        initial={{ opacity: 0, x: 40, rotateY: -8 }}
        animate={{ opacity: 1, x: 0, rotateY: 0 }}
        transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        className="col-span-full lg:col-span-2 flex items-center justify-center lg:justify-start mt-14 lg:mt-0"
      >
        <div className="relative">
          {/* Glow behind code block */}
          <div className="absolute -inset-8 rounded-3xl bg-amber-500/[0.06] blur-2xl pointer-events-none" />
          <CodeDemo duration={30000} writing />
        </div>
      </motion.div>
    </section>
  );
}

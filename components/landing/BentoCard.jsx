"use client";

import { motion } from "motion/react";

export function BentoCard({
  icon,
  title,
  desc,
  children,
  className = "",
  row = 0,
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: row === 0 ? "0px" : "150px" }}
      transition={{
        duration: 0.5,
        delay: row * 0.1,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`group relative bg-[#0f0f11] border border-white/[0.06] hover:border-amber-400/20 rounded-2xl p-8 sm:p-9 h-full transition-all duration-500 overflow-hidden ${className}`}
    >
      {/* Ambient gradient on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-amber-400/[0.03] via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />

      {/* Top-left subtle glow */}
      <div className="absolute -top-24 -left-24 w-48 h-48 rounded-full bg-amber-400/[0.04] blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />

      <span className="relative w-11 h-11 rounded-xl bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-xl mb-5">
        {icon}
      </span>

      <h3 className="relative font-serif text-xl tracking-tight mb-2">
        {title}
      </h3>

      <p className="relative text-sm text-stone-400 leading-relaxed">
        {desc}
      </p>

      <div className="relative">{children}</div>
    </motion.div>
  );
}

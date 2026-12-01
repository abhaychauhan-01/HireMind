"use client";

import { motion } from "motion/react";
import { ROLES } from "@/lib/data";
import { SectionLabel, SectionHeading } from "@/components/reusables";

export default function RolesSection() {
  return (
    <section className="relative z-10 pb-28 max-w-5xl mx-auto px-6">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="text-center mb-16"
      >
        <SectionLabel>Who it&apos;s for</SectionLabel>
        <SectionHeading gray="Built for both sides" gold="of the table" />
      </motion.div>

      <div className="grid md:grid-cols-2 gap-6">
        {ROLES.map((role, i) => (
          <motion.div
            key={role.label}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "150px" }}
            transition={{
              duration: 0.5,
              delay: 0,
              ease: [0.25, 0.46, 0.45, 0.94],
            }}
            className="group relative bg-[#0f0f11] border border-white/[0.06] hover:border-amber-400/20 rounded-2xl p-10 sm:p-12 h-full transition-all duration-500 overflow-hidden"
          >
            {/* Ambient glow */}
            <div className="absolute bottom-0 right-0 w-48 h-48 rounded-full bg-[radial-gradient(circle,rgba(251,191,36,0.05)_0%,transparent_70%)] pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

            <span className="inline-block text-xs font-semibold text-amber-400 tracking-[0.14em] uppercase border border-amber-400/20 bg-amber-400/10 rounded-full px-3 py-1.5 mb-5">
              {role.label}
            </span>

            <h3 className="font-serif text-2xl tracking-tight mb-4">
              {role.title}
            </h3>

            <p className="text-sm text-stone-400 leading-relaxed mb-8">
              {role.desc}
            </p>

            <ul className="space-y-3">
              {role.perks.map((p) => (
                <li key={p} className="flex gap-3 text-sm text-stone-400">
                  <span className="mt-0.5 min-w-4 h-4 rounded-full bg-amber-400/10 border border-amber-400/20 flex items-center justify-center text-xs text-amber-400 shrink-0">
                    ✓
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

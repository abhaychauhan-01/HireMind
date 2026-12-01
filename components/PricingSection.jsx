"use client";

import { motion } from "motion/react";
import { PLANS } from "@/lib/data";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Check } from "lucide-react";

function PricingCard({ plan, index }) {
  const isFeatured = plan.featured;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "150px" }}
      transition={{
        duration: 0.5,
        delay: 0,
        ease: [0.25, 0.46, 0.45, 0.94],
      }}
      className={`relative rounded-2xl p-8 sm:p-10 h-full flex flex-col transition-all duration-500 ${
        isFeatured
          ? "overflow-visible bg-gradient-to-b from-amber-400/[0.08] to-[#0f0f11] border-2 border-amber-400/30 shadow-[0_0_40px_rgba(245,158,11,0.1)]"
          : "overflow-hidden bg-[#0f0f11] border border-white/[0.06] hover:border-white/10"
      }`}
    >
      {/* Featured badge */}
      {isFeatured && (
        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2">
          <span className="inline-block text-xs font-bold text-black tracking-wider uppercase bg-gradient-to-r from-amber-400 to-amber-500 rounded-full px-4 py-1 shadow-[0_0_20px_rgba(245,158,11,0.3)]">
            Most Popular
          </span>
        </div>
      )}

      {/* Plan name */}
      <p className="text-sm font-medium text-stone-400 uppercase tracking-wider mb-2">
        {plan.name}
      </p>

      {/* Price */}
      <div className="flex items-baseline gap-1 mb-1">
        <span className={`font-serif text-5xl tracking-tight ${isFeatured ? "bg-gradient-to-br from-amber-300 to-amber-500 bg-clip-text text-transparent" : "text-white"}`}>
          {plan.price}
        </span>
        <span className="text-sm text-stone-500">/mo</span>
      </div>

      {/* Credits */}
      <p className="text-sm text-stone-500 mb-8">{plan.credits}</p>

      {/* CTA */}
      <Link href="/onboarding" className="w-full mb-8">
        <Button
          variant={isFeatured ? "gold" : "outline"}
          size="lg"
          className="w-full h-11 rounded-xl"
        >
          {plan.price === "$0" ? "Start Free" : "Get Started"}
        </Button>
      </Link>

      {/* Divider */}
      <div className="h-px bg-white/[0.06] mb-6" />

      {/* Features */}
      <ul className="space-y-3 flex-1">
        {plan.features.map((feature) => (
          <li key={feature} className="flex gap-3 text-sm text-stone-400">
            <Check
              size={16}
              className={`mt-0.5 shrink-0 ${
                isFeatured ? "text-amber-400" : "text-stone-600"
              }`}
            />
            {feature}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

export default function PricingSection() {
  return (
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
      {PLANS.map((plan, i) => (
        <PricingCard key={plan.slug} plan={plan} index={i} />
      ))}
    </div>
  );
}

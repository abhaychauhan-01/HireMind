"use client";

import Image from "next/image";
import { LOGOS } from "@/lib/data";

export default function LogoCloud() {
  // Double the logos for seamless infinite scroll
  const doubled = [...LOGOS, ...LOGOS];

  return (
    <section className="relative z-10 border-y border-white/[0.06] py-14 overflow-hidden">
      <p className="text-center text-xs font-medium text-stone-600 tracking-[0.2em] uppercase mb-10">
        Interviewees landed roles at
      </p>

      <div className="marquee-mask">
        <div className="flex items-center gap-16 sm:gap-24 animate-marquee w-max">
          {doubled.map((l, i) => (
            <Image
              key={`${l.alt}-${i}`}
              src={l.src}
              alt={l.alt}
              width={50}
              height={50}
              className="h-5 sm:h-6 w-auto opacity-40 grayscale hover:opacity-70 hover:grayscale-0 transition-all duration-500"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

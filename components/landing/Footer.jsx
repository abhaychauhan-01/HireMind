import Image from "next/image";
import Link from "next/link";

const NAV_LINKS = [
  {
    heading: "Product",
    links: [
      { label: "Features", href: "/#features" },
      { label: "Pricing", href: "/#pricing" },
      { label: "Browse Interviewers", href: "/explore" },
    ],
  },
  {
    heading: "Company",
    links: [
      { label: "About", href: "#" },
      { label: "Blog", href: "#" },
      { label: "Careers", href: "#" },
    ],
  },
  {
    heading: "Legal",
    links: [
      { label: "Privacy", href: "#" },
      { label: "Terms", href: "#" },
    ],
  },
];

export default function Footer() {
  return (
    <footer className="relative z-10 border-t border-white/[0.06] bg-[#09090b]">
      <div className="max-w-5xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-10">
          {/* Brand */}
          <div className="col-span-2">
            <Link href="/" className="flex items-center gap-3 mb-4">
              <Image
                src="/logo2.png"
                alt="HireMind"
                width={120}
                height={40}
                className="h-8 w-auto object-contain"
              />
              <span className="font-semibold tracking-tight text-lg">
                HireMind
              </span>
            </Link>
            <p className="text-sm text-stone-500 leading-relaxed max-w-xs">
              AI-powered mock interview platform. Practice with real engineers,
              get actionable feedback, and land your dream job.
            </p>
          </div>

          {/* Nav columns */}
          {NAV_LINKS.map((group) => (
            <div key={group.heading}>
              <p className="text-xs font-semibold text-stone-400 tracking-wider uppercase mb-4">
                {group.heading}
              </p>
              <ul className="space-y-2.5">
                {group.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-stone-500 hover:text-stone-300 transition-colors duration-200"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="mt-16 pt-8 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-stone-600">
            © {new Date().getFullYear()} HireMind. All rights reserved.
          </p>
          <div className="flex items-center gap-1 text-xs text-stone-600">
            <span>Built with</span>
            <span className="text-amber-400">♥</span>
            <span>using Next.js, Clerk & Stream</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

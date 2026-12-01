import Header from "@/components/Header";
import { ThemeProvider } from "@/components/theme-provider";
import { Toaster } from "@/components/ui/sonner";
import { ClerkProvider } from "@clerk/nextjs";
import { dark } from "@clerk/themes";
import { checkUser } from "@/lib/checkUser";
import "./globals.css";

import "@fontsource/dm-sans/300.css";
import "@fontsource/dm-sans/400.css";
import "@fontsource/dm-sans/500.css";
import "@fontsource/dm-sans/600.css";
import "@fontsource/lora/400.css";
import "@fontsource/lora/500.css";
import "@fontsource/lora/400-italic.css";
import "@fontsource/lora/500-italic.css";
const siteUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
const siteDescription =
  "AI interview infrastructure for secure candidate access, real-time calls, and scalable hiring workflows.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "HireMind",
    template: "%s | HireMind",
  },
  description: siteDescription,
  applicationName: "HireMind",
  keywords: [
    "HireMind",
    "AI interview platform",
    "Next.js",
    "Clerk",
    "Prisma",
    "Stream",
    "Arcjet",
  ],
  openGraph: {
    title: "HireMind",
    description: siteDescription,
    url: siteUrl,
    siteName: "HireMind",
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/hero.png",
        width: 1200,
        height: 630,
        alt: "HireMind platform preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "HireMind",
    description: siteDescription,
    images: ["/hero.png"],
  },
};

export const viewport = {
  colorScheme: "dark",
  themeColor: "#0b0f19",
};

export default async function RootLayout({ children }) {
  await checkUser();
  return (
    <html
      lang="en"
      suppressHydrationWarning
      data-scroll-behavior="smooth"
    >
      <body className="bg-background font-sans text-foreground antialiased">
        <ClerkProvider
          appearance={{
            baseTheme: dark,
          }}
        >
          <ThemeProvider
            attribute="class"
            defaultTheme="dark"
            enableSystem
            disableTransitionOnChange
          >
            <Header />
            <main className="relative min-h-screen overflow-x-clip">
              {children}
            </main>
            <Toaster richColors />
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}

import Link from "next/link";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

const authChecklist = [
  "Dedicated sign-in and sign-up routes",
  "Clerk session management preserved",
  "Protected routes continue to flow through proxy",
];

export const metadata = {
  title: "Authentication",
};

export default function AuthLayout({ children }) {
  return (
    <div className="relative min-h-screen px-6 pb-12 pt-28 sm:px-8 sm:pt-32">
      <div className="absolute inset-x-0 top-0 -z-10 h-[28rem] bg-[radial-gradient(circle_at_top_left,oklch(0.72_0.06_255_/_0.18),transparent_50%)]" />

      <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <section className="space-y-8">
          <div className="space-y-5">
            <Badge variant="outline" className="rounded-full px-3 py-1">
              Secure Access
            </Badge>
            <div className="space-y-4">
              <h1 className="max-w-xl text-balance font-heading text-4xl leading-tight sm:text-5xl">
                Dedicated auth pages keep the first-run experience cleaner and
                easier to maintain.
              </h1>
              <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg">
                The app shell stays lightweight while Clerk handles sign-in,
                sign-up, sessions, and future protected interview workflows.
              </p>
            </div>
          </div>

          <Card className="max-w-xl border-white/10 bg-card/70 backdrop-blur-sm">
            <CardContent className="space-y-4 p-6">
              {authChecklist.map((item) => (
                <div
                  key={item}
                  className="flex items-start gap-3 rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <span className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
                  <p className="text-sm leading-6 text-muted-foreground">
                    {item}
                  </p>
                </div>
              ))}
            </CardContent>
          </Card>

          <div className="flex flex-wrap items-center gap-3">
            <Button asChild variant="outline" className="rounded-full px-5">
              <Link href="/">Back to staging home</Link>
            </Button>
            <Separator
              orientation="vertical"
              className="hidden h-6 bg-white/10 sm:block"
            />
            <p className="text-sm text-muted-foreground">
              Landing page work comes next, after foundation hardening.
            </p>
          </div>
        </section>

        <section className="flex justify-center lg:justify-end">{children}</section>
      </div>
    </div>
  );
}

import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Not Found",
};

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center px-6 pb-12 pt-28 sm:px-8 sm:pt-32">
      <div className="mx-auto w-full max-w-2xl rounded-[2rem] border border-white/10 bg-card/75 p-8 shadow-2xl shadow-black/20 backdrop-blur-sm">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
          404
        </p>
        <h1 className="mt-4 font-heading text-4xl leading-tight">
          This route is not part of the current HireMind surface.
        </h1>
        <p className="mt-4 max-w-xl text-base leading-7 text-muted-foreground">
          The requested page either moved or has not been created yet while the
          platform foundation is being prepared.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild className="rounded-full px-5">
            <Link href="/">Return home</Link>
          </Button>
          <Button asChild variant="outline" className="rounded-full px-5">
            <Link href="/auth/sign-in">Open auth</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}

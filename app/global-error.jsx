"use client";

import { useEffect } from "react";
import "./globals.css";

export default function GlobalError({ error, unstable_retry }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <html lang="en">
      <body className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
        <div className="w-full max-w-lg rounded-[2rem] border border-white/10 bg-card/80 p-8 shadow-2xl shadow-black/20 backdrop-blur-sm">
          <p className="text-sm font-medium uppercase tracking-[0.24em] text-muted-foreground">
            Application Error
          </p>
          <h1 className="mt-4 font-heading text-3xl leading-tight">
            Something interrupted the HireMind app shell.
          </h1>
          <p className="mt-4 text-sm leading-6 text-muted-foreground">
            The error boundary caught an unexpected runtime issue. You can retry
            the render safely from here.
          </p>

          <button
            type="button"
            onClick={() => unstable_retry()}
            className="mt-8 inline-flex h-11 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}

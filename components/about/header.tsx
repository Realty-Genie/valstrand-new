"use client";

import { Button } from "../ui/button";
import { ArrowCircleRightIcon } from "@phosphor-icons/react/dist/ssr";

export const Hero = () => {
  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden">
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.6945 0.1724 132.67 / 0.2), transparent)",
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.03)_100%)] pointer-events-none" />

      <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
        <h3>About Us</h3>
        <h1 className="max-w-4xl text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Domain Depth Paired with Product and Engineering Execution
        </h1>

        <h2 className="mt-6 max-w-2xl text-center text-xs text-muted-foreground sm:text-sm">
          Valstrand’s edge is not just technical breadth. It is the combination
          of domain understanding, workflow sensitivity, product judgment, and
          engineering execution across real estate, regulated financial systems,
          AI, and scalable software platforms
        </h2>
      </div>
    </section>
  );
};

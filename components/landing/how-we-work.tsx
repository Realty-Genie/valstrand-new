"use client";

import { useState } from "react";
import Link from "next/link";
import { Rocket, Users, Cpu, Handshake } from "@phosphor-icons/react/dist/ssr";

const steps = [
  {
    icon: Rocket,
    title: "Rapid MVP Builds",
    description: "Ship fast with focused prototypes that validate your core hypothesis before scaling.",
  },
  {
    icon: Users,
    title: "End-to-End Development",
    description: "Full-cycle product development from concept to production deployment.",
  },
  {
    icon: Cpu,
    title: "AI Transformation",
    description: "Integrate intelligent automation and LLM-powered workflows into existing systems.",
  },
  {
    icon: Handshake,
    title: "Long-Term Partnerships",
    description: "Ongoing engineering support, iteration, and platform evolution over time.",
  },
];

export const HowWeWork = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="w-full">
      <div className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <div className="text-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            From MVP to Long-Term Platform Evolution
          </h2>
          <p className="mt-6 max-w-2xl mx-auto text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg">
            Valstrand supports clients across rapid MVP builds, end-to-end development, dedicated teams, AI transformation, and long-term partnerships.
            {!expanded && (
              <>
                {" "}
                <button
                  onClick={() => setExpanded(true)}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Read more...
                </button>
              </>
            )}
          </p>
        </div>
        <div className="mt-16 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, idx) => (
            <div
              key={idx}
              className="flex flex-col items-center text-center rounded-none border p-8 transition-colors hover:bg-muted/50"
            >
              <step.icon className="size-10 text-primary" weight="duotone" />
              <h3 className="mt-4 text-base font-semibold sm:text-lg">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-muted-foreground">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {expanded && (
          <p className="mt-8 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center max-w-3xl mx-auto">
            Our engagement model adapts to your stage and requirements. For early-stage startups, we begin with rapid MVP development to validate product-market fit. As your organization grows, we transition to dedicated team arrangements or ongoing engineering partnerships. We have worked with clients who started with a single feature and grew to multi-year platform evolution.
            {" "}
            <button
              onClick={() => setExpanded(false)}
              className="text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              Show less
            </button>
          </p>
        )}

        <div className="text-center">
          <Link href="/engagement-models" className="mt-8 inline-block text-sm font-medium hover:underline">
            Explore our engagement models &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};
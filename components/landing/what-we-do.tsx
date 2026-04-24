import Link from "next/link";
import { Brain, Code, Cloud } from "@phosphor-icons/react/dist/ssr";

const cards = [
  {
    title: "Agentic AI & Automation",
    description:
      "Autonomous agents, LLM-powered workflows, copilots, decision support, and document intelligence.",
    icon: Brain,
    link: "/capabilities#agentic-ai-automation",
  },
  {
    title: "Product Engineering",
    description:
      "Enterprise portals, SaaS products, internal tools, and multi-role operational systems.",
    icon: Code,
    link: "/capabilities#product-engineering",
  },
  {
    title: "Cloud Platforms",
    description:
      "AWS, Azure, GCP, DevOps, deployment, and scalable infrastructure.",
    icon: Cloud,
    link: "/capabilities#cloud-infrastructure",
  },
];

export const WhatWeDo = () => {
  return (
    <section className="w-full py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col items-center">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center leading-tight">
            From AI Workflows to Enterprise Platforms
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {cards.map((card, idx) => (
              <Link
                key={idx}
                href={card.link}
                className="flex flex-col items-start justify-start rounded-none border p-8 transition-colors hover:bg-muted/50 group"
              >
                <card.icon className="size-10 text-primary" weight="duotone" />
                <h3 className="mt-4 text-base font-semibold sm:text-lg group-hover:underline">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground sm:text-base">
                  {card.description}
                </p>
              </Link>
            ))}
          </div>
          
          <Link href="/capabilities" className="mt-6 text-sm font-medium hover:underline">
            Explore our full capabilities &rarr;
          </Link>
        </div>
      </div>
    </section>
  );
};
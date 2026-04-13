"use client";

import Image from "next/image";
import {
  CurrencyCircleDollar,
  Buildings,
  City,
  Briefcase,
} from "@phosphor-icons/react/dist/ssr";

const industries = [
  {
    title: "Fintech and regulated platforms",
    icon: CurrencyCircleDollar,
  },
  {
    title: "Real estate and proptech",
    icon: Buildings,
  },
  {
    title: "Government and public-sector workflows",
    icon: City,
  },
  {
    title: "Enterprise SaaS and operational systems",
    icon: Briefcase,
  },
];

export const WhoWeServe = () => {
  return (
    <section className="w-full">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 lg:gap-16 lg:px-4 lg:py-24 sm:px-6">
        <div className="relative order-1 aspect-square w-full">
          <Image src="/software.svg" alt="Software illustration" fill priority />
        </div>
        <div className="order-2 flex flex-col justify-center lg:pl-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center lg:text-left">
            Built for Teams Operating in Real Complexity
          </h1>
          <h2 className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
            We work with startups, enterprises, and government organizations that
            need systems built to handle process complexity, workflow
            accountability, secure data handling, and long-term scale.
          </h2>
          <div className="mt-8 flex flex-col gap-3">
            {industries.map((industry, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 rounded-none border px-4 py-3 transition-colors hover:bg-muted/50"
              >
                <industry.icon className="size-6 shrink-0 text-primary" weight="duotone" />
                <span className="text-sm sm:text-base">{industry.title}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

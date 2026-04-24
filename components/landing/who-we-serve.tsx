"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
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
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 lg:gap-20">
        <div className="order-2 lg:order-2 flex flex-col justify-center lg:pr-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center lg:text-left">
            Built for Teams Operating in Real Complexity
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
            We work with startups, enterprises, and government organizations that need systems built to handle process complexity, workflow accountability, secure data handling, and long-term scale.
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

          {expanded && (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
              Each industry we serve has unique technical requirements. In fintech, systems must comply with financial regulations and handle sensitive financial data securely. Real estate platforms need to manage complex property workflows, agent-broker relationships, and transaction tracking. Government agencies require accessibility compliance, audit trails, and integration with legacy systems.
              {" "}
              <button
                onClick={() => setExpanded(false)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Show less
              </button>
            </p>
          )}

          <div className="mt-10 flex flex-col gap-4">
            {industries.map((industry, idx) => (
              <div
                key={idx}
                className="flex items-center gap-4 rounded-none border px-7 py-4 transition-colors hover:bg-muted/50"
              >
                <industry.icon className="size-7 shrink-0 text-primary m-2" weight="duotone" />
                <span className="text-sm font-medium">{industry.title}</span>
              </div>
            ))}
          </div>

          <Link href="/solutions" className="mt-6 text-sm font-medium hover:underline">
            View our industry solutions &rarr;
          </Link>
        </div>
        <div className="relative order-2 lg:order-1 aspect-square w-full lg:mt-0">
          <Image src="/software.svg" alt="Software illustration showing enterprise platform capabilities" fill priority />
        </div>
      </div>
    </section>
  );
};
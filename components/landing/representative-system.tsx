"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Brain,
  Handshake,
  UserCircle,
  Scales,
  FolderOpen,
  ChartLine,
} from "@phosphor-icons/react/dist/ssr";

const tiles = [
  {
    title: "AI CRM and lead management platforms for real estate",
    icon: Brain,
    link: "/projects#crm",
  },
  {
    title: "Deal and investment management platforms",
    icon: Handshake,
    link: "/projects#deals",
  },
  {
    title: "Investor onboarding and capital workflow platforms",
    icon: UserCircle,
    link: "/projects#investor-onboarding",
  },
  {
    title: "Lending, KYC, and decision automation systems",
    icon: Scales,
    link: "/projects#lending",
  },
  {
    title: "Case management and document-heavy workflow systems",
    icon: FolderOpen,
    link: "/projects#case-management",
  },
  {
    title: "Real estate marketplaces and analytics platforms",
    icon: ChartLine,
    link: "/projects#marketplaces",
  },
];

export const RespresentativeSystem = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 lg:gap-20">
        <div className="order-1 flex flex-col justify-center lg:pr-12">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center lg:text-left">
            Representative Platforms We Help Build
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
            Our work spans platform categories where process, coordination, and data integrity matter.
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
              The platforms we build combine intuitive user interfaces with robust backend systems. We focus on creating workflows that reduce manual effort while maintaining necessary oversight. From AI-powered customer relationship management to automated lending decisions, our systems help organizations operate more efficiently while meeting their compliance requirements.
              {" "}
              <button
                onClick={() => setExpanded(false)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Show less
              </button>
            </p>
          )}

          <Link href="/projects" className="mt-6 text-sm font-medium hover:underline">
            View our project experience &rarr;
          </Link>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tiles.slice(0, 3).map((tile, idx) => (
              <Link
                key={idx}
                href={tile.link}
                className="flex flex-col items-start gap-3 rounded-none border p-5 transition-colors hover:bg-muted/50 group"
              >
                <tile.icon className="size-7 text-primary" weight="duotone" />
                <span className="text-sm font-medium leading-snug group-hover:underline">
                  {tile.title}
                </span>
              </Link>
            ))}
          </div>
        </div>
        <div className="relative order-2 aspect-square w-full mt-10 lg:mt-0">
          <Image src="/crm.svg" alt="CRM illustration showing platform capabilities" fill priority />
        </div>
      </div>
    </section>
  );
};
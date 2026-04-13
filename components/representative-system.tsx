"use client";

import Image from "next/image";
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
  },
  {
    title: "Deal and investment management platforms",
    icon: Handshake,
  },
  {
    title: "Investor onboarding and capital workflow platforms",
    icon: UserCircle,
  },
  {
    title: "Lending, KYC, and decision automation systems",
    icon: Scales,
  },
  {
    title: "Case management and document-heavy workflow systems",
    icon: FolderOpen,
  },
  {
    title: "Real estate marketplaces and analytics platforms",
    icon: ChartLine,
  },
];

export const RespresentativeSystem = () => {
  return (
    <section className="w-full px-4 py-16 sm:px-6 lg:py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 lg:gap-20">
        <div className="order-1 flex flex-col justify-center lg:pr-12">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center lg:text-left">
            Representative Platforms We Help Build
          </h1>
          <h2 className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
            Our work spans platform categories where process, coordination, and data integrity matter.
          </h2>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {tiles.map((tile, idx) => (
              <div
                key={idx}
                className="flex flex-col items-start gap-3 rounded-none border p-5 transition-colors hover:bg-muted/50"
              >
                <tile.icon className="size-7 text-primary" weight="duotone" />
                <span className="text-sm font-medium leading-snug">
                  {tile.title}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="relative order-2 aspect-square w-full mt-10 lg:mt-0">
          <Image src="/crm.svg" alt="CRM illustration" fill priority />
        </div>
      </div>
    </section>
  );
};

'use client'

import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { ArrowCircleRightIcon } from "@phosphor-icons/react/dist/ssr";

export const Hero = () => {
  const router = useRouter();

  return (
    <section className="relative min-h-[60vh] w-full overflow-hidden">
      <div 
        className="absolute inset-0" 
        style={{
          background: "radial-gradient(ellipse 80% 50% at 90% 100%, oklch(0.6945 0.1724 132.67 / 0.2), transparent)"
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_top,transparent_0%,rgba(0,0,0,0.03)_100%)] pointer-events-none" />
      
      <div className="relative mx-auto flex min-h-[60vh] max-w-7xl flex-col justify-end px-4 py-16 sm:px-6 lg:px-8">
        <h1 className="max-w-4xl text-left text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Flexible Engagement Models for Different Build Stages
        </h1>
        
        <h2 className="mt-6 max-w-2xl text-left text-xs text-muted-foreground sm:text-sm">
          We work from rapid MVP delivery to long-term engineering support, depending on your product stage, internal team maturity, and delivery goals. This is directly supported by the deck's engagement model section.
        </h2>
      
        <div className="mt-10 flex flex-col gap-4 sm:flex-row">
          <Button size="lg" variant="outline" className="h-12 px-8" onClick={() => router.push("/contact")}>
            Discuss Your Project
          </Button>
          <Button size="lg" className="h-12 gap-2 px-8" onClick={() => router.push("/capabilities")}>
            Explore Capabilities
            <ArrowCircleRightIcon className="size-5" weight="bold" />
          </Button>
        </div>
      </div>
    </section>
  );
};
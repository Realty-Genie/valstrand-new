'use client'

import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { ArrowCircleRightIcon } from "@phosphor-icons/react/dist/ssr";

export const Header = () => {
  const router = useRouter();

  return (
    <section className="relative min-h-[80vh] w-full overflow-hidden">
      <div 
        className="absolute inset-0" 
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% 0%, oklch(0.6945 0.1724 132.67 / 0.2), transparent)"
        }}
      />
      <div className="absolute inset-0 bg-[linear-gradient(to_bottom,transparent_0%,rgba(0,0,0,0.03)_100%)] pointer-events-none" />
      
      <div className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-4 py-24 sm:px-6 lg:px-8">
        <h1 className="max-w-4xl text-center text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
          Production-Grade AI, Platform, and Cloud Systems for Real-World Operations
        </h1>
        
        <h2 className="mt-6 max-w-2xl text-center text-xs text-muted-foreground sm:text-sm">
          Valstrand Solutions helps startups, enterprises, and government organizations design and build production-grade systems across AI, enterprise platforms, cloud infrastructure, and digital operations. We focus on systems that must scale, integrate, and perform in real workflows.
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

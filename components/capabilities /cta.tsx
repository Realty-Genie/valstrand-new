'use client'

import { useRouter } from "next/navigation";
import { Button } from "../ui/button"
import { ArrowCircleRightIcon } from "@phosphor-icons/react/dist/ssr"

export const CTA = () => {
  const router = useRouter();

  return (
    <section className="relative py-32 overflow-hidden">
      <div 
        className="absolute inset-0" 
        style={{
          background: "radial-gradient(ellipse 60% 40% at 50% 100%, oklch(0.6945 0.1724 132.67 / 0.15), transparent)"
        }}
      />
      
      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
          Need a System That Has to Work Beyond the Demo?
        </h1>
        
        <p className="text-muted-foreground text-sm sm:text-base max-w-xl mx-auto mb-10">
          Valstrand builds production-grade systems that scale, integrate, and perform in real operations.
        </p>
        
        <Button size="lg" className="h-12 px-8 gap-2" onClick={() => router.push("/contact")}>
          Talk to Valstrand
          <ArrowCircleRightIcon className="size-5" weight="bold" />
        </Button>
      </div>
    </section>
  )
}

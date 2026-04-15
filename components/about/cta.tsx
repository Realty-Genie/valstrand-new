'use client';

import { useRouter } from "next/navigation";
import { Button } from "../ui/button";
import { ArrowCircleRightIcon } from "@phosphor-icons/react/dist/ssr";

const proofs = [
  {
    number: "30",
    suffix: "+",
    text: "years combined experience",
  },
  {
    number: "100",
    suffix: "+",
    text: "projects delivered",
  },
  {
    number: "$50",
    suffix: "M+",
    text: "tech initiatives led",
  },
];

export const CTA = () => {
  const router = useRouter();
  return (
    <section className="relative">
      <div className="border-y bg-muted/30">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Why This Team Works
            </h2>
            <p className="text-muted-foreground text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
              Valstrand combines domain-led problem framing with strong product
              engineering execution. That lets clients move faster with less
              translation loss between business goals, workflows, and the systems
              built to support them.
            </p>
          </div>
          <div className="flex flex-col items-center justify-between gap-8 lg:flex-row lg:gap-4">
            {proofs.map((proof, idx) => (
              <div
                key={idx}
                className="flex flex-col items-center text-center"
              >
                <div className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
                  <span className="text-muted-foreground">{proof.number}</span>
                  <span className="text-primary">{proof.suffix}</span>
                </div>
                <p className="mt-2 text-xs uppercase tracking-widest text-muted-foreground sm:text-sm">
                  {proof.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 60% 40% at 50% 100%, oklch(0.6945 0.1724 132.67 / 0.15), transparent)",
          }}
        />
        <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
            Talk to the Team Behind the Build
          </h2>
          <Button size="lg" className="h-12 px-8 gap-2" onClick={() => router.push("/contact")}>
            Start a Conversation
            <ArrowCircleRightIcon className="size-5" weight="bold" />
          </Button>
        </div>
      </div>
    </section>
  );
};

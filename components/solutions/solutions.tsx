'use client'

import { useState, useEffect, useRef } from "react"

const toSlug = (text: string) => text.toLowerCase().replace(/\s+&?\s*/g, "-").replace(/-{2,}/g, "-");

const solutions = [
  {
    title: "Fintech & Regulated Systems",
    description:
      "Valstrand supports platforms where financial workflows, structured approvals, data integrity, and operational accountability matter. This includes lending, KYC, transaction workflows, reporting-heavy systems, and other process-intensive applications. We bring experience across trade processing, settlement systems, AI/ML-driven KYC, and regulated-domain architectures.",
    useCases: [
      "Trade processing",
      "Settlement systems",
      "AI/ML-driven KYC",
      "Regulated-domain architectures"
    ]
  },
  {
    title: "Real Estate & Proptech",
    description:
      "We build systems for brokerages, operators, and investment-focused real estate teams, including CRM platforms, lead automation, marketplaces, analytics, and operational dashboards.",
    useCases: [
      "AI-driven CRM",
      "Lead automation",
      "Marketplaces",
      "Analytics dashboards"
    ]
  },
  {
    title: "Government & Public Sector",
    description:
      "We support secure, citizen-facing and admin-facing systems where workflows, case management, document handling, and visibility are central.",
    useCases: [
      "Case management systems",
      "Document handling",
      "Citizen-facing portals",
      "Admin workflows"
    ]
  },
  {
    title: "Investment & Capital Workflow Platforms",
    description:
      "We design platforms that bring together sourcing, approvals, documentation, investor workflows, and reporting into a unified operating system.",
    useCases: [
      "Pipeline visibility",
      "Investor onboarding",
      "Subscriptions & KYC/AML",
      "Capital workflow management"
    ]
  }
];

export const Solutions = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.findIndex((ref) => ref === entry.target);
            if (index !== -1) setActiveIndex(index);
          }
        });
      },
      { threshold: 0.5 }
    );

    sectionRefs.current.forEach((ref) => {
      if (ref) observer.observe(ref);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <section className="relative">
      <div className="fixed left-8 top-1/2 -translate-y-1/2 z-50 flex flex-col items-center gap-2">
        <div className="h-[25vh] w-1 bg-muted rounded-full overflow-hidden">
          <div 
            className="w-full bg-primary transition-all duration-300"
            style={{ height: `${((activeIndex + 1) / solutions.length) * 100}%` }}
          />
        </div>
        <div className="flex flex-col gap-3 mt-4">
          {solutions.map((_, idx) => (
            <div
              key={idx}
              className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
                idx === activeIndex 
                  ? "bg-primary scale-125 shadow-[0_0_12px_oklch(0.6945_0.1724_132.67/0.5)]" 
                  : "bg-muted-foreground/30"
              }`}
            />
          ))}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {solutions.map((solution, idx) => (
          <article
            key={idx}
            id={toSlug(solution.title)}
            ref={(el) => { sectionRefs.current[idx] = el; }}
            className="py-20 flex items-center relative"
          >
            {idx > 0 && (
              <div className="absolute -top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            )}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 w-full">
              <div className="flex flex-col justify-center">
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-[2px] bg-primary" />
                  <span className="text-primary text-sm font-medium tracking-wider uppercase">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>
                <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                  {solution.title}
                </h1>
                <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                  {solution.description}
                </p>
              </div>

              <div className="flex items-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  {solution.useCases.map((useCase, caseIdx) => (
                    <div
                      key={caseIdx}
                      className="group relative p-6 bg-card border border-border rounded-xl hover:border-primary/50 hover:bg-card/80 transition-all duration-300"
                    >
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 rounded-xl transition-opacity" />
                      <div className="relative">
                        <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center mb-3">
                          <div className="w-2 h-2 rounded-full bg-primary" />
                        </div>
                        <p className="text-sm font-medium leading-snug">
                          {useCase}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

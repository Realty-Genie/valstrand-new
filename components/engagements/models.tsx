'use client';

import { useState, useEffect, useRef } from "react";

const toSlug = (text: string) =>
  text.toLowerCase().replace(/\s+&?\s*/g, "-").replace(/-{2,}/g, "-");

const models = [
  {
    section: "End-to-End Development",
    body: "For clients who need a partner to take a system from concept through design, build, and deployment.",
  },
  {
    section: "Dedicated Teams",
    body: "For companies that need embedded engineering support aligned with an existing roadmap, operating rhythm, and internal team.",
  },
  {
    section: "Rapid MVP Builds",
    body: "For founders or innovation teams that need a production-minded MVP in weeks, not a vague prototype.",
  },
  {
    section: "AI Transformation",
    body: "For organizations exploring how AI should fit into specific workflows, products, or operating processes.",
  },
  {
    section: "Long-Term Partnerships",
    body: "For teams that need continued platform evolution, support, integrations, and roadmap execution.",
  },
  {
    section: "Project Management & Staffing",
    body: "For clients that need structured delivery support, team setup, and coordination around remote or hybrid execution.",
  },
];

export const Models = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const sectionRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = sectionRefs.current.findIndex(
              (ref) => ref === entry.target,
            );
            if (index !== -1) setActiveIndex(index);
          }
        });
      },
      { threshold: 0.5 },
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
            style={{
              height: `${((activeIndex + 1) / models.length) * 100}%`,
            }}
          />
        </div>
        <div className="flex flex-col gap-3 mt-4">
          {models.map((_, idx) => (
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
        {models.map((model, idx) => (
          <article
            key={idx}
            id={toSlug(model.section)}
            ref={(el) => {
              sectionRefs.current[idx] = el;
            }}
            className="py-20 flex items-center relative"
          >
            {idx > 0 && (
              <div className="absolute -top-10 left-0 right-0 h-px bg-gradient-to-r from-transparent via-border to-transparent" />
            )}
            <div className="w-full">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-8 h-[2px] bg-primary" />
                <span className="text-primary text-sm font-medium tracking-wider uppercase">
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                {model.section}
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl leading-relaxed">
                {model.body}
              </p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

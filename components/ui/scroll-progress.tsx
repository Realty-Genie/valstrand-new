"use client";

import { useEffect, useState } from "react";

type Props = {
  ids: string[];
};

export const ScrollProgress = ({ ids }: Props) => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const elements = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = elements.indexOf(entry.target as HTMLElement);
            if (index !== -1) setActiveIndex(index);
          }
        });
      },
      { threshold: 0.5 },
    );

    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, [ids]);

  return (
    <div
      aria-hidden
      className="fixed left-8 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-center gap-2"
    >
      <div className="h-[25vh] w-1 bg-muted rounded-full overflow-hidden">
        <div
          className="w-full bg-primary transition-all duration-300"
          style={{
            height: `${((activeIndex + 1) / ids.length) * 100}%`,
          }}
        />
      </div>
      <div className="flex flex-col gap-3 mt-4">
        {ids.map((id, idx) => (
          <div
            key={id}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              idx === activeIndex
                ? "bg-primary scale-125 shadow-[0_0_12px_oklch(0.6945_0.1724_132.67/0.5)]"
                : "bg-muted-foreground/30"
            }`}
          />
        ))}
      </div>
    </div>
  );
};

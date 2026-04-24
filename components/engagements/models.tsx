import { ScrollProgress } from "../ui/scroll-progress";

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
  const ids = models.map((m) => toSlug(m.section));

  return (
    <section className="relative">
      <ScrollProgress ids={ids} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {models.map((model, idx) => (
          <article
            key={idx}
            id={toSlug(model.section)}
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

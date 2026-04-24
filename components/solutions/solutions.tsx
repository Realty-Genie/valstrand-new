import { ScrollProgress } from "../ui/scroll-progress";

const toSlug = (text: string) =>
  text.toLowerCase().replace(/\s+&?\s*/g, "-").replace(/-{2,}/g, "-");

const solutions = [
  {
    title: "Fintech & Regulated Systems",
    description:
      "Valstrand supports platforms where financial workflows, structured approvals, data integrity, and operational accountability matter. This includes lending, KYC, transaction workflows, reporting-heavy systems, and other process-intensive applications. We bring experience across trade processing, settlement systems, AI/ML-driven KYC, and regulated-domain architectures.",
    useCases: [
      "Trade processing",
      "Settlement systems",
      "AI/ML-driven KYC",
      "Regulated-domain architectures",
    ],
  },
  {
    title: "Real Estate & Proptech",
    description:
      "We build systems for brokerages, operators, and investment-focused real estate teams, including CRM platforms, lead automation, marketplaces, analytics, and operational dashboards.",
    useCases: [
      "AI-driven CRM",
      "Lead automation",
      "Marketplaces",
      "Analytics dashboards",
    ],
  },
  {
    title: "Government & Public Sector",
    description:
      "We support secure, citizen-facing and admin-facing systems where workflows, case management, document handling, and visibility are central.",
    useCases: [
      "Case management systems",
      "Document handling",
      "Citizen-facing portals",
      "Admin workflows",
    ],
  },
  {
    title: "Investment & Capital Workflow Platforms",
    description:
      "We design platforms that bring together sourcing, approvals, documentation, investor workflows, and reporting into a unified operating system.",
    useCases: [
      "Pipeline visibility",
      "Investor onboarding",
      "Subscriptions & KYC/AML",
      "Capital workflow management",
    ],
  },
];

export const Solutions = () => {
  const ids = solutions.map((s) => toSlug(s.title));

  return (
    <section className="relative">
      <ScrollProgress ids={ids} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {solutions.map((solution, idx) => (
          <article
            key={idx}
            id={toSlug(solution.title)}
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
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
                  {solution.title}
                </h2>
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
                        <p className="text-sm font-medium leading-snug">{useCase}</p>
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

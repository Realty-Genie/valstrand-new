import { ScrollProgress } from "../ui/scroll-progress";

const toSlug = (text: string) =>
  text.toLowerCase().replace(/\s+&?\s*/g, "-").replace(/-{2,}/g, "-");

const capabilities = [
  {
    section: "Agentic AI & Automation",
    body: "We build AI systems that fit into live workflows rather than sitting beside them. That includes copilots, structured assistants, automated task orchestration, document intelligence, and decision-support layers for teams working with operational complexity.",
    useCases: [
      "AI assistants for internal teams",
      "Lead qualification and routing",
      "Document summarization and extraction",
      "Operational workflow automation",
      "AI-enhanced CRM and case management",
    ],
  },
  {
    section: "AI & Data",
    body: "We design data and intelligence systems that turn operational data into usable decisions. From predictive analytics and scoring to dashboards and recommendation systems, we focus on AI that supports execution.",
    useCases: [
      "Generative AI and copilots",
      "Predictive intelligence",
      "Computer vision and NLP",
      "Analytics platforms",
      "Reporting and dashboard systems",
    ],
  },
  {
    section: "Product Engineering",
    body: "We build the product layer that users actually work in: portals, dashboards, workflow systems, marketplaces, internal tools, and SaaS products. We focus on scalable, structured applications where multiple roles, permissions, and business rules matter.",
    useCases: [
      "CRM platforms",
      "Portals for investors, operators, or partners",
      "Workflow and approvals systems",
      "Industry-specific SaaS products",
      "Search and analytics interfaces",
    ],
  },
  {
    section: "Cloud Infrastructure",
    body: "Our infrastructure work supports production reliability, maintainability, and scale. We work across AWS, Azure, and GCP, with an emphasis on deployment architecture, DevOps, system performance, and service interoperability.",
    useCases: [
      "Multi-cloud architecture",
      "CI/CD pipeline design",
      "System performance optimization",
      "Service interoperability",
    ],
  },
  {
    section: "Blockchain & Digital Assets",
    body: "Where the use case is real, we support tokenized asset flows, smart contracts, identity systems, and enterprise blockchain architecture for regulated or structured environments.",
    useCases: [
      "Tokenized asset flows",
      "Smart contract development",
      "Enterprise blockchain architecture",
    ],
  },
];

export const Capability = () => {
  const ids = capabilities.map((c) => toSlug(c.section));

  return (
    <section className="relative">
      <ScrollProgress ids={ids} />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {capabilities.map((capability, idx) => (
          <article
            key={idx}
            id={toSlug(capability.section)}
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
                  {capability.section}
                </h2>
                <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
                  {capability.body}
                </p>
              </div>

              <div className="flex items-center">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                  {capability.useCases.map((useCase, caseIdx) => (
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

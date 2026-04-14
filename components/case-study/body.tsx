import Link from "next/link"

const caseStudies = [
  {
    thumbnail:
      "https://images.unsplash.com/photo-1653378972336-103e1ea62721?q=80&w=1470&auto=format&fit=crop",
    title: "Centralized Deal and Investment Workflow Platform",
    category: "Fintech",
    desc: "A platform designed to bring pipeline visibility, document coordination, deal-level collaboration, approvals, and execution tracking into one operating layer for acquisition and capital teams.",
    tags: ["Investment Platform", "Workflow Automation", "Document Management"],
  },
  {
    thumbnail:
      "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1374&auto=format&fit=crop",
    title: "Investor Onboarding and Capital Workflow Platform",
    category: "Investment",
    desc: "A system designed to streamline investor onboarding, document handling, subscriptions, compliance steps, capital operations, and communications inside a more cohesive investor experience.",
    tags: ["KYC/AML", "Investor Portal", "Capital Management"],
  },
  {
    thumbnail:
      "https://images.unsplash.com/vector-1757394158232-bea54f8f767c?q=80&w=1470&auto=format&fit=crop",
    title: "AI CRM and Lead Management Platform for Real Estate",
    category: "Proptech",
    desc: "A multi-role CRM platform for brokers or teams that centralizes inbound leads, follow-up workflows, nurturing, segmentation, pipeline tracking, and AI-assisted prioritization.",
    tags: ["AI/ML", "CRM", "Lead Automation"],
  },
  {
    thumbnail:
      "https://images.unsplash.com/photo-1771931322109-180bb1b35bf8?q=80&w=1470&auto=format&fit=crop",
    title: "Verification, Risk, and Lending Workflow System",
    category: "Fintech",
    desc: "A lending-oriented platform that combines onboarding, document handling, identity verification, risk scoring workflows, application processing, and operational dashboards. The system is designed to support compliance-oriented controls and structured decision-making for financial institutions and alternative lenders.",
    tags: ["Risk Assessment", "Compliance", "Lending"],
  },
  {
    thumbnail:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1470&auto=format&fit=crop",
    title: "Case and Document Workflow System",
    category: "Government",
    desc: "A secure platform for complaint submission, case handling, document processing, and administrative visibility. It supports intake and case creation, identity-linked records, workflow tracking, auditability, and centralized dashboards for operational oversight.",
    tags: ["Case Management", "Document Processing", "Security"],
  },
  {
    thumbnail:
      "https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?q=80&w=1471&auto=format&fit=crop",
    title: "Property Platform with Search, Analytics, and Operational Visibility",
    category: "Proptech",
    desc: "A full-stack real estate platform for listings, search, analytics, and user-facing or operator-facing insights. It includes discovery workflows, listing management, analytics dashboards, behavioral insights, and integrations with external systems.",
    tags: ["Real Estate", "Analytics", "Search"],
  },
];

const toSlug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

export const CaseStudyCard = () => {
  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {caseStudies.map((study, idx) => (
            <Link
              key={idx}
              href={`/projects/${toSlug(study.title)}`}
              className="group block"
            >
              <article className="h-full bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/50 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                <div className="relative aspect-[16/10] overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent z-10" />
                  <img
                    src={study.thumbnail}
                    alt={study.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-4 left-4 z-20 px-3 py-1 bg-primary/90 text-primary-foreground text-xs font-medium rounded-full">
                    {study.category}
                  </span>
                </div>
                
                <div className="p-6">
                  <h3 className="text-lg font-semibold mb-3 group-hover:text-primary transition-colors line-clamp-2">
                    {study.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-3">
                    {study.desc}
                  </p>
                  
                  <div className="flex flex-wrap gap-2">
                    {study.tags.map((tag, tagIdx) => (
                      <span
                        key={tagIdx}
                        className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};

export const CaseStudyBody = () => {
  return <CaseStudyCard />;
};

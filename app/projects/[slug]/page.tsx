"use client"

import React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { ArrowCircleRightIcon, CheckIcon, ArrowLeftIcon } from "@phosphor-icons/react/dist/ssr"

const caseStudies = [
  {
    thumbnail: "https://images.unsplash.com/photo-1653378972336-103e1ea62721?q=80&w=1470&auto=format&fit=crop",
    title: "Centralized Deal and Investment Workflow Platform",
    category: "Fintech",
    desc: "A platform designed to bring pipeline visibility, document coordination, deal-level collaboration, approvals, and execution tracking into one operating layer for acquisition and capital teams.",
    tags: ["Investment Platform", "Workflow Automation", "Document Management"],
    bestFor: [
      "Real estate investment teams",
      "Acquisition and financing workflows",
      "Internal deal committees",
      "Teams managing multiple opportunities across stages",
    ],
    coreCapabilities: [
      "Centralized pipeline view",
      "Deal record and document hub",
      "Workflow stages and milestones",
      "Internal approvals and comments",
      "Role-based access and reporting",
    ],
    cta: "Discuss a Platform Like This",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1557804506-669a67965ba0?q=80&w=1374&auto=format&fit=crop",
    title: "Investor Onboarding and Capital Workflow Platform",
    category: "Investment",
    desc: "A system designed to streamline investor onboarding, document handling, subscriptions, compliance steps, capital operations, and communications inside a more cohesive investor experience.",
    tags: ["KYC/AML", "Investor Portal", "Capital Management"],
    bestFor: [
      "Private investment firms",
      "Syndication and capital raising teams",
      "Investor operations",
      "Fund administration support layers",
    ],
    coreCapabilities: [
      "Investor onboarding",
      "KYC/AML workflow coordination",
      "Digital subscription flow",
      "Data room and document access",
      "Capital contribution workflows",
      "Investor reporting views",
    ],
    cta: "Explore Investor Workflow Systems",
  },
  {
    thumbnail: "https://images.unsplash.com/vector-1757394158232-bea54f8f767c?q=80&w=1470&auto=format&fit=crop",
    title: "AI CRM and Lead Management Platform for Real Estate",
    category: "Proptech",
    desc: "A multi-role CRM platform for brokers or teams that centralizes inbound leads, follow-up workflows, nurturing, segmentation, pipeline tracking, and AI-assisted prioritization.",
    tags: ["AI/ML", "CRM", "Lead Automation"],
    bestFor: [
      "Real estate brokerages",
      "Sales and lead management teams",
      "Multi-agent environments",
      "High-volume inbound lead workflows",
    ],
    coreCapabilities: [
      "Lead capture and intake",
      "Segmentation and routing",
      "Automated nurturing flows",
      "Pipeline management",
      "Team-level visibility",
      "AI-assisted workflow support",
    ],
    cta: "Build an AI-Powered CRM",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1771931322109-180bb1b35bf8?q=80&w=1470&auto=format&fit=crop",
    title: "Verification, Risk, and Lending Workflow System",
    category: "Fintech",
    desc: "A lending-oriented platform that combines onboarding, document handling, identity verification, risk scoring workflows, application processing, and operational dashboards. The system is designed to support compliance-oriented controls and structured decision-making for financial institutions and alternative lenders.",
    tags: ["Risk Assessment", "Compliance", "Lending"],
    bestFor: [
      "Financial institutions",
      "Alternative lenders",
      "Fintech platforms",
      "Credit and underwriting teams",
    ],
    coreCapabilities: [
      "Identity and document verification",
      "Risk scoring workflows",
      "Application processing",
      "Ops dashboards",
      "Compliance-oriented controls",
    ],
    cta: "Discuss Your Lending Platform",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1470&auto=format&fit=crop",
    title: "Case and Document Workflow System",
    category: "Government",
    desc: "A secure platform for complaint submission, case handling, document processing, and administrative visibility. It supports intake and case creation, identity-linked records, workflow tracking, auditability, and centralized dashboards for operational oversight.",
    tags: ["Case Management", "Document Processing", "Security"],
    bestFor: [
      "Government departments",
      "Public service platforms",
      "Enterprise support teams",
      "Complaint and grievance systems",
    ],
    coreCapabilities: [
      "Intake and case creation",
      "Identity-linked records",
      "Document handling",
      "Admin dashboards",
      "Workflow tracking and auditability",
    ],
    cta: "Build a Workflow System",
  },
  {
    thumbnail: "https://images.unsplash.com/photo-1686061594225-3e92c0cd51b0?q=80&w=1471&auto=format&fit=crop",
    title: "Property Platform with Search, Analytics, and Operational Visibility",
    category: "Proptech",
    desc: "A full-stack real estate platform for listings, search, analytics, and user-facing or operator-facing insights. It includes discovery workflows, listing management, analytics dashboards, behavioral insights, and integrations with external systems.",
    tags: ["Real Estate", "Analytics", "Search"],
    bestFor: [
      "Real estate marketplaces",
      "Property listing platforms",
      "Brokerage networks",
      "Real estate analytics teams",
    ],
    coreCapabilities: [
      "Search and discovery",
      "Listing workflows",
      "Analytics dashboards",
      "Behavioral insights",
      "External integrations",
    ],
    cta: "Build a Property Platform",
  },
];

const toSlug = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const fromSlug = (slug: string) => {
  return caseStudies.find((s) => toSlug(s.title) === slug);
};

export default function PerProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const router = useRouter();
  const { slug } = React.use(params);
  const study = fromSlug(slug);

  if (!study) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Project Not Found</h1>
          <Link href="/projects">
            <Button variant="outline">Back to Projects</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen">
      <Link
        href="/projects"
        className="fixed top-24 left-8 z-50 flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
      >
        <ArrowLeftIcon className="size-4" />
        Back to Projects
      </Link>

      <article className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <img
          src={study.thumbnail}
          alt={study.title}
          className="w-full aspect-[16/9] object-cover rounded-2xl mb-8"
        />

        <div className="flex items-center gap-3 mb-6">
          <span className="px-3 py-1 bg-primary/10 text-primary text-xs font-medium rounded-full">
            {study.category}
          </span>
          <div className="flex flex-wrap gap-2">
            {study.tags.map((tag, idx) => (
              <span key={idx} className="px-2 py-1 bg-muted text-muted-foreground text-xs rounded-md">
                {tag}
              </span>
            ))}
          </div>
        </div>

        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6">
          {study.title}
        </h1>

        <p className="text-lg text-muted-foreground leading-relaxed mb-12">
          {study.desc}
        </p>

        <div className="relative">
          <div 
            className="absolute inset-0 -z-10"
            style={{
              background: "radial-gradient(ellipse 60% 40% at 50% 0%, oklch(0.6945 0.1724 132.67 / 0.08), transparent)"
            }}
          />
          
          <div className="bg-card border border-border rounded-2xl p-8 mb-12">
            <h2 className="text-xl font-semibold mb-4">Best For</h2>
            <ul className="space-y-3">
              {study.bestFor.map((item, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <CheckIcon className="size-5 text-primary mt-0.5 shrink-0" />
                  <span className="text-muted-foreground">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">Core Capabilities</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {study.coreCapabilities.map((cap, idx) => (
              <div
                key={idx}
                className="group p-5 bg-card border border-border rounded-xl hover:border-primary/50 hover:bg-card/80 transition-all duration-300"
              >
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                  </div>
                  <span className="font-medium">{cap}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative py-16 text-center">
          <div 
            className="absolute inset-0 -z-10"
            style={{
              background: "radial-gradient(ellipse 60% 50% at 50% 100%, oklch(0.6945 0.1724 132.67 / 0.12), transparent)"
            }}
          />
          <h2 className="text-2xl sm:text-3xl font-bold mb-4">
            {study.cta || "Ready to Build Something Similar?"}
          </h2>
          <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
            Let&apos;s discuss how Valstrand can build a system tailored to your specific workflow and operational requirements.
          </p>
          <Button size="lg" className="h-12 px-8 gap-2" onClick={() => router.push("/contact")}>
            Start a Conversation
            <ArrowCircleRightIcon className="size-5" weight="bold" />
          </Button>
        </div>
      </article>
    </main>
  );
}

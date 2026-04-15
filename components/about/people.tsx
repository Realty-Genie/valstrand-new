import { LinkedinLogoIcon } from "@phosphor-icons/react/dist/ssr";
import Image from "next/image";

const people = [
  {
    name: "Vipin Garg",
    role: "Financial Assets SME · Chartered Financial Analyst · Project Management Professional",
    body: "Vipin brings deep experience across regulated fintech products, real estate and financial assets, and cross-functional technology execution. He is best positioned on the site as the bridge between business complexity, platform requirements, and delivery structure. This is grounded in the team section of the deck and the LinkedIn company footprint showing Vipin associated with product, project, AI/ML, and financial planning/analysis work.",
    linkedin: "https://ca.linkedin.com/in/gargvipin1810",
    profile: "/vipin.png",
  },
  {
    name: "Ashwani Jain",
    role: "AI, Automation and Growth SME",
    body: "Ashwani brings product scale, automation thinking, marketplace orientation, and AI-led execution experience. He should be positioned as the product-and-scale leader across AI systems, operational platforms, and growth-sensitive product environments. This is grounded in the team section of the deck.",
    linkedin: "https://ca.linkedin.com/in/ashwani-jain",
    profile: "/ashwini.png"
  },
];

export const People = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 space-y-16">
      {people.map((person, idx) => (
        <div
          key={idx}
          className="flex flex-col lg:flex-row items-start gap-8 p-8 bg-card border border-border rounded-2xl"
        >
          <div className="flex-1 space-y-4">
            <h2 className="text-3xl font-bold text-primary">{person.name}</h2>
            <h3 className="text-lg font-medium text-foreground">
              {person.role}
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              {person.body}
            </p>
            <a
              href={person.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 transition-colors"
            >
              <LinkedinLogoIcon className="w-5 h-5" />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>
          </div>
          <div className="lg:w-48 lg:flex-shrink-0">
            <Image
              src={person.profile}
              height={48}
              width={48}
              alt={person.name}
              className="w-32 h-32 lg:w-48 lg:h-48 rounded-xl object-cover"
            />
          </div>
        </div>
      ))}
    </div>
  );
};

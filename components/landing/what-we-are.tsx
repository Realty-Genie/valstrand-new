'use client'
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export const WhatWeAre = () => {
  const [expanded, setExpanded] = useState(false);

  return (
    <section className="w-full">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 lg:gap-16 lg:px-4 lg:py-24 sm:px-6 mt-16">
        <div className="flex flex-col justify-center order-2 lg:order-1 lg:pr-8">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center lg:text-left">
            Built for Complex Systems, Not Lightweight Demos
          </h2>
          <p className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
            Valstrand Solutions is a technology consulting and product
            development firm focused on building production-grade systems across
            AI, enterprise software, cloud platforms, and emerging technologies.
            We work with organizations that need reliable systems, structured
            workflows, and scalable architecture rather than one-off prototypes.
            {!expanded && (
              <>
                {" "}
                <button
                  onClick={() => setExpanded(true)}
                  className="text-sm font-medium text-muted-foreground hover:text-foreground"
                >
                  Read more...
                </button>
              </>
            )}
          </p>

          {expanded && (
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
              Our team combines decades of experience in software engineering, data science, and cloud architecture. We understand that enterprise systems must handle complex business logic, integrate with multiple data sources, and support hundreds or thousands of concurrent users.
              {" "}
              <button
                onClick={() => setExpanded(false)}
                className="text-sm font-medium text-muted-foreground hover:text-foreground"
              >
                Show less
              </button>
            </p>
          )}

          <Link href="/about" className="mt-6 text-sm font-medium hover:underline">
            Learn more about us &rarr;
          </Link>
        </div>
        <div className="relative order-2 aspect-[3/3] w-full mb-12 mt-10">
          <Image src="/what-are-we.gif" alt="Valstrand team building production-grade systems" fill priority />
        </div>
      </div>
    </section>
  );
};
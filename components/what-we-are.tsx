import Image from "next/image";

export const WhatWeAre = () => {
  return (
    <section className="w-full">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2 lg:gap-16 lg:px-4 lg:py-24 sm:px-6">
        <div className="flex flex-col justify-center order-2 lg:order-1 lg:pr-8">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl text-center lg:text-left">
            Built for Complex Systems, Not Lightweight Demos
          </h1>
          <h2 className="mt-6 text-sm leading-relaxed text-muted-foreground sm:text-base lg:text-lg text-center lg:text-left">
            Valstrand Solutions is a technology consulting and product development firm focused on building production-grade systems across AI, enterprise software, cloud platforms, and emerging technologies. We work with organizations that need reliable systems, structured workflows, and scalable architecture rather than one-off prototypes.
          </h2>
        </div>
        <div className="relative order-1 aspect-[4/3] w-full lg:order-2 mb-12 mt-12">
          <Image
            src="/logo.jpg"
            alt="Background"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>
    </section>
  );
};

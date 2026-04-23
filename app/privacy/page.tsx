import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy policy for Valstrand Solutions",
};

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight mb-8">Privacy Policy</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="text-muted-foreground">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-4">Introduction</h2>
        <p className="text-muted-foreground">
          Valstrand Solutions (&quot;we&quot;, &quot;our&quot;, or &quot;us&quot;) is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-4">Information We Collect</h2>
        <p className="text-muted-foreground">
          We may collect information you provide directly, such as when you contact us through our website forms. This may include your name, email address, company name, and any other information you choose to provide.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-4">How We Use Your Information</h2>
        <p className="text-muted-foreground">
          We use the information we collect to respond to your inquiries, provide you with information about our services, and improve our website and services.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-4">Contact Us</h2>
        <p className="text-muted-foreground">
          If you have questions about this Privacy Policy, please contact us at <a href="mailto:valstrandsolutions@gmail.com" className="text-primary hover:underline">valstrandsolutions@gmail.com</a>.
        </p>
      </div>
    </main>
  );
}
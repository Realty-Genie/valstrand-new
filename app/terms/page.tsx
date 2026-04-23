import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of service for Valstrand Solutions",
};

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-24 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-bold tracking-tight mb-8">Terms of Service</h1>
      <div className="prose prose-neutral dark:prose-invert">
        <p className="text-muted-foreground">
          Last updated: {new Date().toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" })}
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-4">Agreement to Terms</h2>
        <p className="text-muted-foreground">
          By accessing or using the Valstrand Solutions website and services, you agree to be bound by these Terms of Service and all applicable laws and regulations.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-4">Services</h2>
        <p className="text-muted-foreground">
          Valstrand Solutions provides technology consulting and product development services. The specific terms of any engagement will be outlined in a separate statement of work or contract.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-4">Intellectual Property</h2>
        <p className="text-muted-foreground">
          All content on this website and any materials provided by Valstrand Solutions are protected by intellectual property rights. Client deliverables are governed by the specific terms of the engagement agreement.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-4">Limitation of Liability</h2>
        <p className="text-muted-foreground">
          To the fullest extent permitted by law, Valstrand Solutions shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of or inability to use our services.
        </p>
        <h2 className="text-xl font-semibold mt-8 mb-4">Contact Us</h2>
        <p className="text-muted-foreground">
          If you have questions about these Terms of Service, please contact us at <a href="mailto:valstrandsolutions@gmail.com" className="text-primary hover:underline">valstrandsolutions@gmail.com</a>.
        </p>
      </div>
    </main>
  );
}
import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { cn } from "@/lib/utils";
import { Navbar } from "@/components/landing/navbar";
import { Footer } from "@/components/landing/footer";

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.valstrand.com"),
  title: {
    template: "%s | Valstrand - Custom Software Solutions, Development Platforms & Systems",
    default: "Valstrand - Custom Software Solutions, Development Platforms & Systems",
  },
  description: "Valstrand offers custom software solutions, development platforms, and workflow systems. Build, deploy, and scale your applications with expert support.",
  keywords: ["development", "platform", "tools", "deployment", "scaling", "developer tools", "solutions", "platforms", "systems", "workflows"],
  authors: [{ name: "Valstrand" }],
  alternates: {
    canonical: "https://www.valstrand.com",
  },
  openGraph: {
    title: "Valstrand",
    description: "Modern Development Platform",
    type: "website",
    locale: "en_US",
    url: "https://www.valstrand.com",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
  twitter: {
    card: "summary_large_image",
    title: "Valstrand",
    description: "Modern Development Platform",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(
        "h-full",
        "antialiased",
        "font-mono",
        jetbrainsMono.variable,
      )}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              name: "Valstrand",
              url: "https://www.valstrand.com",
              logo: "https://www.valstrand.com/logo.jpg",
              contactPoint: {
                "@type": "ContactPoint",
                email: "valstrandsolutions@gmail.com",
                contactType: "customer service",
              },
              sameAs: [
                "https://www.linkedin.com/company/valstrand-solutions/",
              ],
            }),
          }}
        />
        {/*<Script
          src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"
          strategy="lazyOnload"
        />
        <Script
          strategy="lazyOnload"
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());
              gtag('config', 'GA_MEASUREMENT_ID');
            `,
          }}
        />*/}
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}

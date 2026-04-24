import type { Metadata } from "next";
import { JetBrains_Mono } from "next/font/google";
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
    template: "%s | Valstrand",
    default: "Valstrand - Modern Development Platform",
  },
  description: "Valstrand provides powerful development tools and services to build, deploy, and scale your applications with ease.",
  keywords: ["development", "platform", "tools", "deployment", "scaling", "developer tools"],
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
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        {children}
        <Footer/>
      </body>
    </html>
  );
}

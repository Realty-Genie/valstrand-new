"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { Button } from "./ui/button";

const navlinks = [
  { name: "Home", link: "/" },
  { name: "Capabilities", link: "/capabilities" },
  { name: "Solutions", link: "/solutions" },
  { name: "Project Experience", link: "/projects" },
  { name: "Engagement Models", link: "/engagement-models" },
  { name: "About", link: "/about" },
  { name: "Contact", link: "/contact" },
];

export const Navbar = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) return null;

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="absolute left-1/2 flex -translate-x-1/2 items-center gap-2 font-semibold lg:static lg:translate-x-0"
        >
          <Image
            src="/logo.jpg"
            height={28}
            width={28}
            alt="logo"
            className="rounded-sm"
          />
          <span>Valstrand</span>
        </Link>
        <div className="hidden lg:flex lg:items-center lg:gap-8">
          {navlinks.map((nav, index) => (
            <Link
              href={nav.link}
              key={index}
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              {nav.name}
            </Link>
          ))}
        </div>


        <button
          className="lg:hidden"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <Button>Book now</Button>
      </div>

      {mobileOpen && (
        <div className="border-t lg:hidden">
          <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6">
            <div className="flex flex-col gap-4">
              {navlinks.map((nav, index) => (
                <Link
                  href={nav.link}
                  key={index}
                  onClick={() => setMobileOpen(false)}
                  className="text-base font-medium text-muted-foreground transition-colors hover:text-foreground"
                >
                  {nav.name}
                </Link>
              ))}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Sparkles, Download } from "lucide-react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import { profileData } from "@/data/profile";
import MobileMenu from "./MobileMenu";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/projects", label: "Projects" },
  { href: "/skills", label: "Skills" },
  { href: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        isScrolled
          ? "bg-[#0B0D0F]/85 backdrop-blur-md border-b border-white/[0.08] shadow-[0_4px_30px_rgba(0,0,0,0.5)]"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <Container>
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <Link
            href="/"
            className="group flex items-center gap-2.5 text-lg font-bold tracking-tight text-[#F5F2E9] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5C542] rounded-lg"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-tr from-[#F5C542] to-[#F5F2E9] text-[#0B0D0F] flex items-center justify-center font-black text-sm shadow-[0_0_12px_rgba(245,197,66,0.4)] group-hover:scale-105 transition-transform">
              KS
            </span>
            <span className="group-hover:text-white transition-colors">
              kamruzzaman<span className="text-[#F5C542]">.dev</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            className="hidden md:flex items-center gap-1 p-1.5 rounded-full bg-[#171A1D]/80 border border-white/[0.08] shadow-inner backdrop-blur-md"
            aria-label="Main Navigation"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`px-4 py-1.5 text-sm font-medium rounded-full transition-all duration-200 relative ${
                    isActive
                      ? "text-[#F5F2E9] bg-gradient-to-r from-[#F5C542]/20 to-[#F5F2E9]/20 border border-[#F5C542]/40 shadow-sm"
                      : "text-[#A5A5A5] hover:text-[#F5F2E9] hover:bg-white/[0.04]"
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="sr-only">(current page)</span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right Action: Download Resume & Let's Talk CTA */}
          <div className="hidden md:flex items-center gap-2.5">
            <Button
              href={profileData.resumeUrl}
              download={profileData.resumeFileName}
              variant="outline"
              size="sm"
              icon={Download}
              className="border-white/10 hover:border-[#F5C542]/40 text-xs"
            >
              Resume
            </Button>
            <Button
              href="/contact"
              variant="secondary"
              size="sm"
              icon={Sparkles}
              className="border-white/10 hover:border-[#F5C542]/50 text-xs"
            >
              Let&apos;s Talk
            </Button>
          </div>

          {/* Mobile hamburger button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="p-2.5 rounded-xl text-[#A5A5A5] hover:text-white hover:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-[#F5C542]"
              aria-label="Open mobile menu"
            >
              <Menu className="w-5 h-5" />
            </button>
          </div>
        </div>
      </Container>

      {/* Mobile Menu Drawer */}
      <MobileMenu
        isOpen={mobileMenuOpen}
        onClose={() => setMobileMenuOpen(false)}
        navLinks={navLinks}
        currentPath={pathname}
      />
    </header>
  );
}

import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navLinks, siteConfig } from "../config";
import { BrandLogo } from "./BrandLogo";

interface NavbarProps {
  onNavigate: (targetId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMobileMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [mobileMenuOpen]);

  const handleLinkClick = (targetId: string) => {
    setMobileMenuOpen(false);
    onNavigate(targetId);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E4E4E7] bg-[#FAFAFA]/90 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => handleLinkClick("top")}
          className="cursor-pointer rounded-md py-1 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]"
          aria-label={`${siteConfig.companyName} home`}
        >
          <BrandLogo />
        </button>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-8 md:flex"
        >
          {navLinks.map((link) => (
            <button
              key={link.targetId}
              type="button"
              onClick={() => handleLinkClick(link.targetId)}
              className="cursor-pointer text-sm font-medium text-[#52525B] transition-colors hover:text-[#09090B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] rounded-sm px-1 py-0.5"
            >
              {link.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <a
            href={siteConfig.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-md bg-[#09090B] px-4 py-2 text-sm font-medium text-white transition-all duration-150 hover:-translate-y-0.5 hover:bg-[#18181B] hover:shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B] focus-visible:ring-offset-2"
          >
            Book Intro Call
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2} />
          </a>
        </div>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          className="inline-flex cursor-pointer items-center justify-center rounded-md border border-[#E4E4E7] bg-white p-2 text-[#09090B] transition-colors hover:bg-[#F4F4F5] md:hidden focus:outline-none focus-visible:ring-2 focus-visible:ring-[#09090B]"
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        >
          {mobileMenuOpen ? (
            <X className="h-4 w-4" />
          ) : (
            <Menu className="h-4 w-4" />
          )}
        </button>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="border-t border-[#E4E4E7] bg-white px-4 py-4 md:hidden"
        >
          <nav
            aria-label="Mobile navigation"
            className="flex flex-col space-y-1"
          >
            {navLinks.map((link) => (
              <button
                key={link.targetId}
                type="button"
                onClick={() => handleLinkClick(link.targetId)}
                className="w-full cursor-pointer rounded-md px-3 py-2.5 text-left text-sm font-medium text-[#52525B] transition-colors hover:bg-[#FAFAFA] hover:text-[#09090B]"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-3">
              <a
                href={siteConfig.bookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileMenuOpen(false)}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-md bg-[#09090B] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#18181B]"
              >
                Book Intro Call
                <ArrowUpRight className="h-4 w-4" strokeWidth={2} />
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ChevronDown, Search } from "lucide-react";
import M2Logo from "@/components/M2Logo";

const navItems = [
  {
    label: "What We Do",
    href: "/what-we-do",
    children: [
      { label: "Strategy & Consulting", href: "/what-we-do/strategy-consulting" },
      { label: "Digital Transformation", href: "/what-we-do/digital-transformation" },
      { label: "Technology & AI", href: "/what-we-do/technology-ai" },
      { label: "Research & Intelligence", href: "/what-we-do/research-intelligence" },
      { label: "Creative & Brand", href: "/what-we-do/creative-brand" },
      { label: "Institutional & Governance", href: "/what-we-do/institutional-governance" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Government & Public Sector", href: "/industries/government-public-sector" },
      { label: "Infrastructure", href: "/industries/infrastructure" },
      { label: "Energy", href: "/industries/energy" },
      { label: "Finance", href: "/industries/finance" },
      { label: "Trade & Logistics", href: "/industries/trade-logistics" },
      { label: "Agriculture", href: "/industries/agriculture" },
      { label: "Technology", href: "/industries/technology" },
      { label: "Development & NGOs", href: "/industries/development-ngos" },
      { label: "Private Sector", href: "/industries/private-sector" },
      { label: "Investment", href: "/industries/investment" },
    ],
  },
  { label: "Insights", href: "/insights" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "About", href: "/about" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();
  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveDropdown(null);
        setIsOpen(false);
      }
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  useEffect(() => {
    setIsOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  return (
    <nav
      ref={navRef}
      aria-label="Primary Navigation"
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 border-b ${
        scrolled
          ? "bg-[#09090b]/95 border-white/10 shadow-[0_1px_30px_rgba(0,0,0,0.45)] backdrop-blur-2xl py-4"
          : "bg-[#09090b] border-white/5 py-5"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 flex items-center justify-between">
        <Link href="/" className="flex items-center" aria-label="M2 Creative & Consulting home">
          <M2Logo width={108} priority className="brightness-0 invert" />
        </Link>

        {/* Desktop */}
        <div className="hidden lg:flex items-center gap-7">
          {navItems.map((item) => {
            const isExpanded = activeDropdown === item.label;
            const menuId = `nav-submenu-${item.label.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
            return (
              <div
                key={item.label}
                className="relative flex items-center gap-1"
                onMouseEnter={() => item.children && setActiveDropdown(item.label)}
                onMouseLeave={() => item.children && setActiveDropdown(null)}
              >
                <Link
                  href={item.href}
                  className={`flex items-center gap-1 text-[11px] font-bold uppercase tracking-[0.18em] transition-colors ${
                    pathname.startsWith(item.href) && item.href !== "/"
                      ? "text-[#C9A84C]"
                      : "text-white/65 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
                {item.children && (
                  <button
                    type="button"
                    aria-label={`Toggle ${item.label} submenu`}
                    aria-expanded={isExpanded}
                    aria-controls={menuId}
                    onClick={() => setActiveDropdown(isExpanded ? null : item.label)}
                    className="text-white/55 hover:text-[#C9A84C] p-1 transition-colors"
                  >
                    <ChevronDown
                      size={12}
                      className={`transition-transform duration-150 ${isExpanded ? "rotate-180 text-[#C9A84C]" : ""}`}
                    />
                  </button>
                )}

                {item.children && isExpanded && (
                  <motion.div
                    id={menuId}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                    className="absolute top-full left-0 pt-4 min-w-[240px] z-50"
                  >
                    <div className="bg-[#0f1113] border border-white/10 py-2 shadow-2xl">
                      {item.children.map((child) => (
                        <Link
                          key={child.href}
                          href={child.href}
                          className="block px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-white/60 hover:text-white hover:bg-white/5 transition-colors"
                        >
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>
            );
          })}
          <Link
            href="/search"
            aria-label="Search M2 Creative & Consulting"
            className={`p-2 border border-white/10 hover:border-[#C9A84C] transition-colors ${
              pathname === "/search" ? "text-[#C9A84C] border-[#C9A84C]" : "text-white/65 hover:text-white"
            }`}
          >
            <Search size={15} />
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#C9A84C] px-5 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#09090b] hover:bg-[#e2b65d] transition-colors"
          >
            Talk to M2
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="flex lg:hidden items-center gap-3">
          <Link
            href="/search"
            aria-label="Search site"
            className="text-white/75 hover:text-[#C9A84C] p-1.5"
          >
            <Search size={20} />
          </Link>
          <button
            type="button"
            aria-label={isOpen ? "Close navigation" : "Open navigation"}
            aria-expanded={isOpen}
            className="text-white p-1"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 top-[64px] bg-[#09090b] z-[90] p-6 flex flex-col gap-6 overflow-y-auto"
          >
            {navItems.map((item) => (
              <div key={item.label}>
                <Link
                  href={item.href}
                  className="block text-base font-bold uppercase tracking-widest text-white hover:text-[#C9A84C] transition-colors py-2"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="mt-2 pl-4 flex flex-col gap-1 border-l border-white/10">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="text-xs font-semibold uppercase tracking-widest text-white/55 hover:text-white py-1.5 transition-colors"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <Link
              href="/search"
              className="text-base font-bold uppercase tracking-widest text-white/80 hover:text-[#C9A84C] transition-colors py-2"
            >
              Search Directory
            </Link>
            <Link
              href="/contact"
              className="mt-2 inline-flex items-center justify-center bg-[#C9A84C] px-6 py-4 text-sm font-bold uppercase tracking-widest text-[#09090b]"
            >
              Talk to M2
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

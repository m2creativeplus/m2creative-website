"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import M2Logo from "@/components/M2Logo";

const navLinks = [
  { label: "Governance", href: "/about" },
  { label: "Intelligence", href: "/services" },
  { label: "Sectors", href: "/sectors" },
  { label: "Infrastructure", href: "/products" },
  { label: "Dossier", href: "/projects" },
  { label: "AI Studio", href: "/studio" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-[100] transition-all duration-500 ${
        scrolled
          ? "bg-[#09090b]/95 border-white/10 shadow-[0_1px_30px_rgba(0,0,0,0.45)] backdrop-blur-2xl py-4"
          : "bg-[#09090b] border-white/10 py-6"
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-8 lg:px-12 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center group" aria-label="M2 Creative home">
          <M2Logo width={108} priority className="brightness-0 invert" />
        </Link>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
             <Link 
               key={link.label} 
               href={link.href}
               className={`relative font-mono text-[11px] font-bold uppercase tracking-widest transition-colors group ${
                 pathname === link.href ? "text-m2-gold" : "text-m2-text-muted hover:text-white"
               }`}
             >
               {link.label}
             </Link>
          ))}
          <Link href="/contact" className="button-outline ml-4">
            INITIATE
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button 
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
          className="lg:hidden text-white"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="fixed inset-0 top-[76px] bg-black z-[90] p-8 flex flex-col gap-8"
          >
            {navLinks.map((link) => (
              <Link 
                key={link.label} 
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-2xl font-mono uppercase tracking-widest font-bold text-white hover:text-m2-gold transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link href="/contact" onClick={() => setIsOpen(false)} className="button-primary text-center">
              INITIATE PROTOCOL
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}

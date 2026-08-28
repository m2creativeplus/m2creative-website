"use client";

import Link from "next/link";
import MainLayout from "@/components/layout/MainLayout";
import { motion, Variants } from "framer-motion";

const STAGGER_CHILD: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } }
};

const STAGGER_CONTAINER: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.1, delayChildren: 0.2 }
  }
};

export default function Home() {
  return (
    <MainLayout>
      {/* Background Glow */}
      <div className="glow-bg" />

      {/* Telemetry Hero with Framer Motion */}
      <section className="pt-32 pb-16 px-8 max-w-7xl mx-auto border-b border-m2-border relative z-10">
        <motion.div 
          className="flex flex-col gap-6"
          variants={STAGGER_CONTAINER}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={STAGGER_CHILD} className="font-mono text-xs text-m2-gold uppercase tracking-widest flex items-center gap-4">
            <span className="w-2 h-2 bg-m2-green rounded-full animate-pulse shadow-[0_0_8px_#009639]"></span>
            SYSTEM ONLINE // M2_SOVEREIGN_CORE // EAST_AFRICA_NODE
          </motion.div>
          
          <motion.h1 variants={STAGGER_CHILD} className="text-sovereign text-5xl md:text-7xl font-bold tracking-tight text-white max-w-4xl drop-shadow-lg">
            Architecting the Digital Sovereignty of Institutions.
          </motion.h1>
          
          <motion.p variants={STAGGER_CHILD} className="text-m2-text-muted text-lg max-w-2xl font-body mt-4">
            We design, build, and deploy AI Workforce Systems, Sovereign Data Lakes, and Governance Technology for the Republic of Somaliland and global markets.
          </motion.p>
          
          <motion.div variants={STAGGER_CHILD} className="mt-8 flex gap-4">
            <Link href="/portfolio" className="bg-m2-gold text-black px-6 py-3 rounded-sm font-mono text-sm uppercase tracking-wide hover:bg-white transition-all shadow-[0_0_15px_rgba(212,175,55,0.3)] hover:shadow-[0_0_25px_rgba(255,255,255,0.4)]">
              View Canonical Dossier
            </Link>
            <Link href="/contact" className="panel-glass text-white px-6 py-3 rounded-sm font-mono text-sm uppercase tracking-wide hover:border-m2-gold transition-colors">
              Request Strategic Audit
            </Link>
          </motion.div>
        </motion.div>
      </section>

      {/* Infinite Trust Marquee (Stripe/Enterprise Style) */}
      <section className="py-6 border-b border-m2-border bg-m2-void overflow-hidden flex whitespace-nowrap relative z-10">
        <motion.div 
          className="flex gap-16 items-center font-mono text-xs text-m2-text-muted uppercase tracking-widest"
          animate={{ x: [0, -1035] }}
          transition={{ repeat: Infinity, ease: "linear", duration: 20 }}
        >
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-16 items-center">
              <span>TRUSTED BY INSTITUTIONS</span>
              <span className="text-m2-gold">✦</span>
              <span>HOUSE OF ELDERS (GUURTI)</span>
              <span className="text-m2-gold">✦</span>
              <span>SOMALILAND NATIONAL PORTAL</span>
              <span className="text-m2-gold">✦</span>
              <span>ENERGY BRIDGE NETWORKS</span>
              <span className="text-m2-gold">✦</span>
              <span>QUIKPAY EXCHANGE</span>
              <span className="text-m2-gold">✦</span>
            </div>
          ))}
        </motion.div>
      </section>

      {/* Proof-Based Narrative / Capabilities */}
      <section className="py-24 px-8 max-w-7xl mx-auto border-b border-m2-border relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h3 className="font-mono text-m2-gold text-sm mb-4">00 // OPERATIONAL DOCTRINE</h3>
          <h2 className="text-3xl md:text-4xl font-bold text-white font-heading max-w-3xl">
            We do not sell theoretical roadmaps. We engineer deployed reality.
          </h2>
        </motion.div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4 className="text-xl font-bold text-white mb-2">The M2 Advantage</h4>
            <p className="text-m2-text-muted text-sm leading-relaxed mb-6">
              Most consultancies deliver 50-page PDFs. We deliver working code, automated intelligence platforms, and sovereign data architectures. We multiply organizational productivity by 10-50x using highly specialized, AI-native workflows.
            </p>
          </motion.div>
          <div className="grid grid-cols-2 gap-6 font-mono text-xs text-m2-text-muted">
            {["Government Digital Transformation", "AI Content Intelligence Platforms", "Sovereign Data Archiving", "High-Density Operational SaaS"].map((item, idx) => (
              <motion.div 
                key={item}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 * idx }}
                className="panel-glass p-4 group hover:border-m2-gold transition-colors cursor-default"
              >
                <span className="text-m2-gold block mb-2 group-hover:animate-pulse">++</span>
                {item}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3-Column Architecture Grid (Glassmorphism & Hover States) */}
      <section className="py-24 px-8 max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Strategy */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="panel-glass p-10 relative group transition-all duration-300 hover:shadow-[0_8px_30px_rgba(212,175,55,0.15)]"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-m2-gold transition-colors" />
            <h3 className="font-mono text-m2-gold text-sm mb-4">01 // STRATEGY</h3>
            <h2 className="text-2xl font-bold text-white mb-4 font-heading group-hover:text-m2-gold transition-colors">Strategic & Government Consulting</h2>
            <p className="text-m2-text-muted text-sm leading-relaxed font-body">
              Providing policy-level advisory to Ministries and Parastatals, guiding agencies toward ISO compliance, and designing localized operational strategies.
            </p>
          </motion.div>
          
          {/* Creative */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="panel-glass p-10 relative group transition-all duration-300 hover:shadow-[0_8px_30px_rgba(212,175,55,0.15)]"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-m2-gold transition-colors" />
            <h3 className="font-mono text-m2-gold text-sm mb-4">02 // CREATIVE</h3>
            <h2 className="text-2xl font-bold text-white mb-4 font-heading group-hover:text-m2-gold transition-colors">Institutional Branding & Design</h2>
            <p className="text-m2-text-muted text-sm leading-relaxed font-body">
              Transforming complex policies into executive visual reports, and establishing unified, secure visual identity systems that project authority and trust.
            </p>
          </motion.div>

          {/* GovTech */}
          <motion.div 
            whileHover={{ y: -5 }}
            className="panel-glass p-10 relative group transition-all duration-300 hover:shadow-[0_8px_30px_rgba(212,175,55,0.15)]"
          >
            <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-m2-gold transition-colors" />
            <h3 className="font-mono text-m2-gold text-sm mb-4">03 // GOVTECH</h3>
            <h2 className="text-2xl font-bold text-white mb-4 font-heading group-hover:text-m2-gold transition-colors">GovTech & Digital Infrastructure</h2>
            <p className="text-m2-text-muted text-sm leading-relaxed font-body">
              Engineering core transaction systems and high-density operational SaaS, including secure portals and AI-driven data intelligence workflows.
            </p>
          </motion.div>
        </div>
      </section>
    </MainLayout>
  );
}

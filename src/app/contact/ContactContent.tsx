"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Send, Mail, MapPin, Globe, CheckCircle2 } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { siteConfig } from "@/lib/data";

const AREAS_OF_INTEREST = [
  "Strategy & Advisory",
  "Research & Intelligence",
  "Government Advisory",
  "Project Development",
  "Investment Readiness",
  "Digital Transformation",
  "Communications & Branding",
  "Training & Capacity Building",
  "Partnership / Consortium",
  "Research Collaboration",
  "Other",
];

export default function ContactContent() {
  const [formState, setFormState] = useState<"idle" | "preparing" | "prepared">("idle");
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    country: "",
    interest: "",
    message: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormState("preparing");
    setError(null);

    const parts = formData.name.trim().split(/\s+/);
    const firstName = parts[0] || "";
    const lastName = parts.slice(1).join(" ") || "-";

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          firstName,
          lastName,
          email: formData.email,
          phone: formData.phone,
          subject: `[M2 Inquiry] ${formData.interest || "General"} — ${formData.organization || formData.name}`,
          message: `Organization: ${formData.organization || "N/A"}\nCountry: ${formData.country || "N/A"}\n\n${formData.message}`,
        }),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setFormState("idle");
        setError(data.error || `Submission failed. Please email us directly at ${siteConfig.email}`);
        return;
      }
      setFormData({ name: "", organization: "", email: "", phone: "", country: "", interest: "", message: "" });
      setFormState("prepared");
    } catch {
      setFormState("idle");
      setError(`Network error. Please email us directly at ${siteConfig.email}`);
    }
  };

  const inputClasses =
    "w-full px-4 py-3 bg-m2-void border border-m2-border/50 rounded-lg text-m2-text text-sm focus:outline-none focus:border-m2-gold/50 focus:ring-1 focus:ring-m2-gold/20 transition-all placeholder:text-m2-text-muted/50";

  return (
    <>
      <Navbar />
      <main className="pt-[72px]">
        {/* Hero */}
        <section className="py-24 lg:py-32 relative overflow-hidden">
          <div className="absolute inset-0 grid-bg opacity-30" />
          <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-m2-gold/5 rounded-full blur-[128px]" />
          <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <p className="text-xs font-semibold uppercase tracking-[4px] text-m2-gold mb-4">
                Contact
              </p>
              <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-m2-text mb-6">
                Start a{" "}
                <span className="gradient-text-gold">Conversation</span>
              </h1>
              <p className="text-lg text-m2-text-muted max-w-2xl leading-relaxed">
                Tell us what you are working on. Whether you are developing a
                strategy, researching an issue, preparing a project, assessing
                an investment opportunity or exploring a partnership, we would be
                pleased to hear from you.
              </p>
            </motion.div>
          </div>
        </section>

        {/* Form + Info */}
        <section className="py-16 lg:py-24">
          <div className="max-w-5xl mx-auto px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Contact Info */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="space-y-8"
              >
                <div>
                  <h3 className="font-heading text-lg font-semibold text-m2-text mb-4">
                    Get in touch
                  </h3>
                  <div className="space-y-4">
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="flex items-center gap-3 text-m2-text-muted hover:text-m2-gold transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-m2-void-light flex items-center justify-center group-hover:bg-m2-gold/10 transition-colors">
                        <Mail size={18} className="text-m2-gold" />
                      </div>
                      <span className="text-sm">{siteConfig.email}</span>
                    </a>
                    <div className="flex items-center gap-3 text-m2-text-muted">
                      <div className="w-10 h-10 rounded-lg bg-m2-void-light flex items-center justify-center">
                        <MapPin size={18} className="text-m2-gold" />
                      </div>
                      <span className="text-sm">{siteConfig.location}</span>
                    </div>
                    <a
                      href={`https://${siteConfig.domain}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3 text-m2-text-muted hover:text-m2-gold transition-colors group"
                    >
                      <div className="w-10 h-10 rounded-lg bg-m2-void-light flex items-center justify-center group-hover:bg-m2-gold/10 transition-colors">
                        <Globe size={18} className="text-m2-gold" />
                      </div>
                      <span className="text-sm">{siteConfig.domain}</span>
                    </a>
                  </div>
                </div>

                <div>
                  <h4 className="font-heading text-sm font-semibold text-m2-text mb-3">
                    Connect
                  </h4>
                  <div className="flex gap-3">
                    {Object.entries(siteConfig.social).map(([platform, url]) => (
                      <a
                        key={platform}
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-10 h-10 rounded-lg bg-m2-void-light flex items-center justify-center text-m2-text-muted hover:text-m2-gold hover:bg-m2-gold/10 transition-all text-xs font-semibold uppercase"
                      >
                        {platform.slice(0, 2)}
                      </a>
                    ))}
                  </div>
                </div>

                <div className="glass p-6">
                  <p className="text-xs text-m2-text-muted uppercase tracking-wider mb-2">
                    What happens next
                  </p>
                  <p className="font-heading text-lg font-semibold text-m2-gold">
                    A considered response
                  </p>
                  <p className="text-sm text-m2-text-muted mt-1">
                    We review inquiries carefully and respond as soon as practical.
                  </p>
                </div>
              </motion.div>

              {/* Form */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="lg:col-span-2"
              >
                {formState === "prepared" ? (
                  <div className="glass p-12 text-center" role="status" aria-live="polite">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", bounce: 0.5 }}
                    >
                      <CheckCircle2
                        size={64}
                        className="text-m2-success mx-auto mb-6"
                      />
                    </motion.div>
                    <h3 className="font-heading text-2xl font-bold text-m2-text mb-3">
                      Email Draft Prepared
                    </h3>
                    <p className="text-m2-text-muted">
                      Your email app should now contain a pre-filled inquiry. Review
                      it and press send. We will respond as soon as practical.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="glass p-8 lg:p-10">
                    {/* Row 1: Name + Organization */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="contact-name" className="block text-sm font-medium text-m2-text mb-2">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          id="contact-name"
                          required
                          minLength={2}
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className={inputClasses}
                          placeholder="Your full name"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-organization" className="block text-sm font-medium text-m2-text mb-2">
                          Organization
                        </label>
                        <input
                          type="text"
                          id="contact-organization"
                          value={formData.organization}
                          onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                          className={inputClasses}
                          placeholder="Your organization (optional)"
                        />
                      </div>
                    </div>

                    {/* Row 2: Email + Phone */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="contact-email" className="block text-sm font-medium text-m2-text mb-2">
                          Professional Email *
                        </label>
                        <input
                          type="email"
                          id="contact-email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className={inputClasses}
                          placeholder="your@email.com"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-phone" className="block text-sm font-medium text-m2-text mb-2">
                          Phone / WhatsApp
                        </label>
                        <input
                          type="tel"
                          id="contact-phone"
                          value={formData.phone}
                          onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                          className={inputClasses}
                          placeholder="+252 XX XXX XXXX"
                        />
                      </div>
                    </div>

                    {/* Row 3: Country + Area of Interest */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                      <div>
                        <label htmlFor="contact-country" className="block text-sm font-medium text-m2-text mb-2">
                          Country / Location
                        </label>
                        <input
                          type="text"
                          id="contact-country"
                          value={formData.country}
                          onChange={(e) => setFormData({ ...formData, country: e.target.value })}
                          className={inputClasses}
                          placeholder="e.g. Somaliland, UAE, UK"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-interest" className="block text-sm font-medium text-m2-text mb-2">
                          Area of Interest *
                        </label>
                        <select
                          id="contact-interest"
                          required
                          value={formData.interest}
                          onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                          className={inputClasses}
                        >
                          <option value="">Select an area</option>
                          {AREAS_OF_INTEREST.map((area) => (
                            <option key={area} value={area}>
                              {area}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    {/* Message */}
                    <div className="mb-8">
                      <label htmlFor="contact-message" className="block text-sm font-medium text-m2-text mb-2">
                        Message *
                      </label>
                      <textarea
                        id="contact-message"
                        required
                        minLength={20}
                        rows={5}
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className={`${inputClasses} resize-none`}
                        placeholder="Tell us what you are working on, what you need, and how we can help..."
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={formState === "preparing"}
                      className="w-full flex items-center justify-center gap-2 px-8 py-4 bg-m2-gold text-m2-void font-semibold rounded-xl hover:bg-m2-gold-dark transition-all hover:shadow-lg hover:shadow-m2-gold/20 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      {formState === "preparing" ? (
                        <>
                          <div className="w-5 h-5 border-2 border-m2-void/30 border-t-m2-void rounded-full animate-spin" />
                          Preparing...
                        </>
                      ) : (
                        <>
                          <Send size={18} />
                          Submit Inquiry
                        </>
                      )}
                    </button>
                    {error && (
                      <p className="mt-4 text-sm text-red-400" role="alert">{error}</p>
                    )}
                  </form>
                )}
              </motion.div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

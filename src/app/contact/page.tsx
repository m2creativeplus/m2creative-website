"use client";

import PageHero from "@/components/PageHero";
import { useState } from "react";
import { Phone, Mail, MapPin, Send, CheckCircle, Loader2 } from "lucide-react";

export default function ContactPage() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const validateForm = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.firstName.trim()) newErrors.firstName = "First name is required";
    if (!formData.lastName.trim()) newErrors.lastName = "Last name is required";
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }
    if (!formData.message.trim()) newErrors.message = "Message is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateForm()) return;

    setIsSubmitting(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      if (!res.ok || !data.ok) {
        setErrors({ message: data.error || "Failed to submit inquiry. Please email consulting@m2creativeconsultancy.com." });
        return;
      }
      setIsSubmitted(true);
      setFormData({ firstName: "", lastName: "", email: "", phone: "", subject: "", message: "" });
      setTimeout(() => setIsSubmitted(false), 5000);
    } catch {
      setErrors({ message: "Network error submitting inquiry. Please try again." });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  return (
    <div className="bg-white min-h-screen">
      <PageHero
        title="Contact Us"
        subtitle="Let's discuss how we can partner on your next major initiative."
        breadcrumbs={[{ label: "Contact" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-bold text-neutral-900 mb-6">Get in Touch</h3>
              <p className="text-neutral-600 leading-relaxed text-lg">
                We work with government institutions, international organizations, and forward-thinking enterprises. Reach out to schedule a strategic consultation.
              </p>
            </div>

            <div className="space-y-8">
              <a
                href="tel:+252634706330"
                className="flex items-center space-x-6 group p-4 -ml-4 rounded-xl hover:bg-neutral-50 transition-colors"
              >
                <div className="w-14 h-14 bg-neutral-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <Phone className="w-6 h-6 text-[#b78327]" />
                </div>
                <div>
                  <div className="font-semibold text-neutral-900 text-lg">Phone</div>
                  <div className="text-neutral-500 group-hover:text-[#b78327] transition-colors">+252 63 4706330</div>
                </div>
              </a>

              <a
                href="mailto:consulting@m2creativeconsultancy.com"
                className="flex items-center space-x-6 group p-4 -ml-4 rounded-xl hover:bg-neutral-50 transition-colors"
              >
                <div className="w-14 h-14 bg-neutral-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <Mail className="w-6 h-6 text-[#b78327]" />
                </div>
                <div>
                  <div className="font-semibold text-neutral-900 text-lg">Email</div>
                  <div className="text-neutral-500 group-hover:text-[#b78327] transition-colors">
                    consulting@m2creativeconsultancy.com
                  </div>
                </div>
              </a>

              <div className="flex items-center space-x-6 p-4 -ml-4">
                <div className="w-14 h-14 bg-neutral-900 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-[#b78327]" />
                </div>
                <div>
                  <div className="font-semibold text-neutral-900 text-lg">Headquarters</div>
                  <div className="text-neutral-500">Hargeisa, Republic of Somaliland</div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-neutral-50 p-8 rounded-2xl border border-neutral-100 shadow-sm">
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center h-full">
                <CheckCircle className="w-20 h-20 text-green-600 mb-6" />
                <h3 className="text-2xl font-bold text-neutral-900 mb-4">Message Received</h3>
                <p className="text-neutral-600 text-lg">
                  Thank you for reaching out. A consultant will review your inquiry and respond shortly.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="firstName" className="block text-sm font-semibold text-neutral-700 mb-2">
                      First Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="firstName"
                      name="firstName"
                      value={formData.firstName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.firstName ? "border-red-500" : "border-neutral-300"} focus:outline-none focus:ring-2 focus:ring-[#b78327]`}
                    />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1">{errors.firstName}</p>}
                  </div>
                  <div>
                    <label htmlFor="lastName" className="block text-sm font-semibold text-neutral-700 mb-2">
                      Last Name <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="lastName"
                      name="lastName"
                      value={formData.lastName}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.lastName ? "border-red-500" : "border-neutral-300"} focus:outline-none focus:ring-2 focus:ring-[#b78327]`}
                    />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1">{errors.lastName}</p>}
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-neutral-700 mb-2">
                      Corporate Email <span className="text-red-500">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full px-4 py-3 rounded-lg border ${errors.email ? "border-red-500" : "border-neutral-300"} focus:outline-none focus:ring-2 focus:ring-[#b78327]`}
                    />
                    {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-neutral-700 mb-2">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#b78327]"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-semibold text-neutral-700 mb-2">
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-4 py-3 rounded-lg border border-neutral-300 focus:outline-none focus:ring-2 focus:ring-[#b78327]"
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold text-neutral-700 mb-2">
                    Project Details <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 rounded-lg border ${errors.message ? "border-red-500" : "border-neutral-300"} focus:outline-none focus:ring-2 focus:ring-[#b78327]`}
                  />
                  {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-neutral-900 hover:bg-neutral-800 text-white font-bold py-4 px-6 rounded-lg transition-colors flex justify-center items-center"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="mr-2 w-5 h-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="ml-2 w-5 h-5" />
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

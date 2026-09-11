"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2 } from "lucide-react";

export default function FloatingLeadCard() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Real implementation would wire to Formspree or Convex
  };

  if (submitted) {
    return (
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-[#0f1113] border border-[#b78327]/30 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/50 flex flex-col items-center justify-center text-center min-h-[320px]"
      >
        <CheckCircle2 size={48} className="text-[#b78327] mb-4" />
        <h3 className="text-xl font-semibold text-white mb-2">Request Received</h3>
        <p className="text-[#53646d] text-sm">Our partners will be in touch shortly to discuss your strategic requirements.</p>
      </motion.div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3 }}
      className="bg-[#0f1113]/95 backdrop-blur-md border border-white/10 rounded-2xl p-6 sm:p-8 shadow-2xl shadow-black/50"
    >
      <div className="mb-6">
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#b78327] mb-2">Private Consultation</p>
        <h3 className="text-xl font-semibold text-white">Discuss a project</h3>
      </div>
      
      <form onSubmit={handleSubmit} className="flex flex-col gap-4">
        <div>
          <label htmlFor="name" className="sr-only">Full Name</label>
          <input 
            type="text" 
            id="name" 
            required 
            placeholder="Your name" 
            className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#b78327] transition-colors"
          />
        </div>
        <div>
          <label htmlFor="email" className="sr-only">Work Email</label>
          <input 
            type="email" 
            id="email" 
            required 
            placeholder="Work email address" 
            className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white placeholder:text-white/30 focus:outline-none focus:border-[#b78327] transition-colors"
          />
        </div>
        <div>
          <label htmlFor="type" className="sr-only">Engagement Type</label>
          <select 
            id="type" 
            required
            className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-[#b78327] transition-colors appearance-none"
          >
            <option value="" disabled selected className="text-white/30">Select engagement type...</option>
            <option value="strategy">Strategy & Advisory</option>
            <option value="digital">Digital Transformation</option>
            <option value="research">Intelligence & Research</option>
            <option value="project">Project Development</option>
          </select>
        </div>
        
        <button 
          type="submit" 
          className="mt-2 w-full bg-white text-black font-semibold rounded-lg px-4 py-3 text-sm flex items-center justify-center gap-2 hover:bg-[#e2b65d] transition-colors"
        >
          Request Consultation <ArrowRight size={16} />
        </button>
      </form>
      
      <p className="mt-4 text-center text-[10px] text-white/40">
        Protected by M2 Privacy protocols.
      </p>
    </motion.div>
  );
}

"use client";

import PageHero from "@/components/PageHero";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight, ExternalLink } from "lucide-react";

export default function CaseStudiesPage() {
  const [activeCategory, setActiveCategory] = useState("all");

  const categories = [
    { id: "all", name: "All Work" },
    { id: "government", name: "Government & Institutional" },
    { id: "branding", name: "Brand Architecture" },
    { id: "digital", name: "Digital Transformation" },
  ];

  const caseStudies = [
    {
      id: "csc-branding-system",
      title: "National Civil Service Branding",
      client: "Civil Service Commission",
      category: "government",
      categoryLabel: "Government & Institutional",
      description: "Comprehensive branding system for Civil Service Commission publications, including layout templates, color schemes, and typography guidelines ensuring national consistency.",
      images: ["/images/portfolio/csc-branding-system.jpeg"],
      tags: ["Brand Identity", "Design System", "Institutional Guidelines"],
    },
    {
      id: "national-constitution",
      title: "Somaliland Constitution Redesign",
      client: "Republic of Somaliland",
      category: "government",
      categoryLabel: "Government & Institutional",
      description: "Official design for the Somaliland Constitution featuring national colors and elegant typography in both red and green editions.",
      images: ["/images/portfolio/constitution-design.jpeg"],
      tags: ["Editorial Design", "National Identity", "Typography"],
    },
    {
      id: "csc-id-guidelines",
      title: "National Employment ID Framework",
      client: "Civil Service Commission",
      category: "government",
      categoryLabel: "Government & Institutional",
      description: "Comprehensive guidelines for the standardized employment ID card system, featuring bilingual design in Somali and English.",
      images: ["/images/portfolio/id-card-guidelines.png"],
      tags: ["Security Design", "Policy Guidelines", "Bilingual"],
    },
    {
      id: "landnest-corporate",
      title: "Landnest Corporate Identity",
      client: "Landnest General Trading",
      category: "branding",
      categoryLabel: "Brand Architecture",
      description: "Modern corporate identity and interior signage design for Landnest General Trading, featuring contemporary typography and brand colors.",
      images: ["/images/portfolio/landnest-office-signage.png"],
      tags: ["Corporate Identity", "Spatial Design", "Signage"],
    },
    {
      id: "digital-portfolio",
      title: "Professional Digital Presence",
      client: "Internal / Executive",
      category: "digital",
      categoryLabel: "Digital Transformation",
      description: "Modern, responsive digital platform showcasing professional experience, achievements, and capabilities.",
      images: [
        "/images/portfolio/macbook-mockup-1.png",
        "/images/portfolio/macbook-mockup-2.png",
        "/images/portfolio/macbook-front-view.png",
      ],
      tags: ["Web Design", "UI/UX", "Frontend Architecture"],
    },
    {
      id: "government-fleet",
      title: "National Fleet Branding",
      client: "Multiple Ministries",
      category: "government",
      categoryLabel: "Government & Institutional",
      description: "Large-scale vehicle branding and graphics for government and institutional vehicles ensuring high visibility and authority.",
      images: [
        "/images/portfolio/vehicle-mockup-1.png",
        "/images/portfolio/vehicle-mockup-2.png"
      ],
      tags: ["Fleet Graphics", "Large Format", "Public Visibility"],
    }
  ];

  const filteredProjects = activeCategory === "all" 
    ? caseStudies 
    : caseStudies.filter(p => p.category === activeCategory);

  return (
    <div className="bg-white min-h-screen">
      <PageHero
        title="Case Studies"
        subtitle="Evidence-based transformations delivered for government and enterprise."
        breadcrumbs={[{ label: "Insights", href: "/insights" }, { label: "Case Studies" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-16">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setActiveCategory(category.id)}
              className={`px-6 py-3 rounded-full text-sm font-semibold transition-all duration-300 ${
                activeCategory === category.id
                  ? "bg-neutral-900 text-white shadow-md"
                  : "bg-white text-neutral-600 border border-neutral-200 hover:border-neutral-400 hover:text-neutral-900"
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

      </div>
    </div>
  );
}

// Separate component to handle internal image state for each card
function ProjectCard({ project }: { project: any }) {
  const [imageIndex, setImageIndex] = useState(0);

  const nextImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setImageIndex((prev) => (prev + 1) % project.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.preventDefault();
    setImageIndex((prev) => (prev - 1 + project.images.length) % project.images.length);
  };

  return (
    <div className="group bg-white rounded-xl border border-neutral-100 overflow-hidden hover:shadow-2xl transition-all duration-500 flex flex-col">
      <div className="relative h-64 overflow-hidden bg-neutral-100">
        <Image
          src={project.images[imageIndex]}
          alt={project.title}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Navigation arrows if multiple images */}
        {project.images.length > 1 && (
          <>
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
            <button
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-white"
            >
              <ChevronLeft className="w-5 h-5 text-neutral-900" />
            </button>
            <button
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 bg-white/90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-md hover:bg-white"
            >
              <ChevronRight className="w-5 h-5 text-neutral-900" />
            </button>
            
            {/* Dots */}
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5 z-10">
              {project.images.map((_: any, idx: number) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx === imageIndex ? "bg-white w-4" : "bg-white/60 w-1.5"
                  }`}
                />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="p-8 flex flex-col flex-grow">
        <div className="mb-4">
          <span className="text-xs font-bold text-[#b78327] uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
            {project.categoryLabel}
          </span>
        </div>
        
        <h3 className="text-xl font-bold text-neutral-900 mb-2">
          {project.title}
        </h3>
        <p className="text-sm text-neutral-500 font-medium mb-4">
          Client: {project.client}
        </p>
        
        <p className="text-neutral-600 mb-6 text-sm line-clamp-3">
          {project.description}
        </p>

        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag: string, index: number) => (
            <span
              key={index}
              className="text-xs font-medium text-neutral-600 bg-neutral-100 px-2 py-1 rounded-md"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto pt-4 border-t border-neutral-100 flex justify-end">
          <Link 
            href="#"
            className="inline-flex items-center text-sm font-semibold text-neutral-900 hover:text-[#b78327] transition-colors"
          >
            View Full Study
            <ExternalLink className="ml-2 w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}

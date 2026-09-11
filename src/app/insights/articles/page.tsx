import PageHero from "@/components/PageHero";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calendar, Clock } from "lucide-react";

export default function ArticlesPage() {
  const articles = [
    {
      id: "gemini-ai-design",
      title: "How Google Gemini is Transforming Graphic Design Workflow",
      excerpt: "Exploring the practical applications of AI in professional design environments and how tools like Gemini are accelerating creative ideation.",
      date: "May 15, 2024",
      readTime: "5 min read",
      category: "Artificial Intelligence",
      image: "/images/blog/gemini-design.jpg"
    },
    {
      id: "government-communication-digital-age",
      title: "Government Communication in the Digital Age",
      excerpt: "Strategies for public institutions to maintain authority while increasing transparency and engagement through digital channels.",
      date: "April 22, 2024",
      readTime: "8 min read",
      category: "Institutional Governance",
      image: "/images/blog/gov-comms.jpg"
    },
    {
      id: "gemini-creative-exploration",
      title: "Creative Exploration with AI Models",
      excerpt: "Moving beyond basic prompting: How to structure AI interactions to generate truly novel creative concepts and strategic frameworks.",
      date: "March 10, 2024",
      readTime: "6 min read",
      category: "Creative Strategy",
      image: "/images/blog/ai-exploration.jpg"
    }
  ];

  return (
    <div className="bg-white min-h-screen">
      <PageHero
        title="Articles & Insights"
        subtitle="Perspectives on strategy, technology, design, and institutional governance."
        breadcrumbs={[{ label: "Insights", href: "/insights" }, { label: "Articles" }]}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {articles.map((article, index) => (
            <article 
              key={index} 
              className="bg-white rounded-xl border border-neutral-100 overflow-hidden hover:shadow-xl transition-shadow duration-300 flex flex-col h-full"
            >
              <div className="relative h-48 w-full bg-neutral-100">
                {/* Fallback pattern if image is missing since we didn't migrate specific blog images yet */}
                <div className="absolute inset-0 bg-neutral-900 flex items-center justify-center p-6">
                    <h3 className="text-white/30 font-bold text-2xl text-center leading-tight uppercase tracking-widest">{article.category}</h3>
                </div>
              </div>
              
              <div className="p-8 flex flex-col flex-grow">
                <div className="flex items-center space-x-4 mb-4 text-xs font-medium text-neutral-500 uppercase tracking-wide">
                  <span className="flex items-center">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {article.date}
                  </span>
                  <span className="flex items-center">
                    <Clock className="w-3.5 h-3.5 mr-1" />
                    {article.readTime}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-neutral-900 mb-3 line-clamp-2 hover:text-[#b78327] transition-colors">
                  <Link href={`/insights/articles/${article.id}`}>
                    {article.title}
                  </Link>
                </h3>
                
                <p className="text-neutral-600 mb-6 line-clamp-3">
                  {article.excerpt}
                </p>
                
                <div className="mt-auto pt-4 border-t border-neutral-100 flex items-center justify-between">
                  <span className="text-xs font-bold text-[#b78327] uppercase tracking-wider bg-orange-50 px-3 py-1 rounded-full">
                    {article.category}
                  </span>
                  <Link 
                    href={`/insights/articles/${article.id}`}
                    className="flex items-center text-sm font-semibold text-neutral-900 hover:text-[#b78327] transition-colors"
                  >
                    Read Article
                    <ArrowRight className="w-4 h-4 ml-1" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}

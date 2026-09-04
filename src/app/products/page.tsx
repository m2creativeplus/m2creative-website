import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Products & Tech | M2 Creative & Consulting",
  description: "A selection of M2 product concepts and digital platforms, from workshop operations to public information systems.",
};
import { ExternalLink } from "lucide-react";
import MainLayout from "@/components/layout/MainLayout";
import { products, techStack } from "@/lib/data";

const statusColors: Record<string, string> = {
  green: "text-m2-green border-m2-green",
  blue: "text-m2-blue border-m2-blue",
  gold: "text-m2-gold border-m2-gold",
  purple: "text-purple-400 border-purple-400",
};

export default function ProductsPage() {
  return (
    <MainLayout>
      <main>
        {/* Header Section */}
        <section className="py-20 px-8 border-b border-m2-border max-w-7xl mx-auto">
          <div className="font-mono text-xs text-m2-gold uppercase tracking-widest flex items-center gap-4 mb-6">
            <span className="w-2 h-2 bg-m2-green rounded-full animate-pulse"></span>
            PRODUCTS & PLATFORMS
          </div>
          <h1 className="font-heading text-4xl sm:text-6xl font-bold text-white mb-6">
            The M2 Product Suite
          </h1>
          <p className="text-m2-text-muted text-lg max-w-2xl font-body">
            A selection of digital products we are building, testing or
            developing with partners.
          </p>
        </section>

        {/* Product Grid */}
        <section className="py-16 px-8 max-w-7xl mx-auto border-b border-m2-border">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-0 border border-m2-border">
            {products.map((product, i) => (
              <div
                key={product.name}
                className={`panel-solid p-8 relative border-b lg:border-b-0 ${
                  (i + 1) % 3 !== 0 ? "lg:border-r" : ""
                } border-m2-border flex flex-col group`}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-transparent group-hover:bg-m2-gold transition-colors" />
                
                <div className="flex items-center justify-between mb-6 border-b border-m2-border pb-4">
                  <span
                    className={`px-2 py-1 text-[9px] font-mono uppercase tracking-widest border ${
                      statusColors[product.statusColor] || "text-white border-white"
                    }`}
                  >
                    {product.status}
                  </span>
                  <ExternalLink
                    size={16}
                    className="text-m2-text-muted opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>

                <div className="flex-1">
                  <h3 className="font-heading text-2xl font-bold text-white mb-2">
                    {product.name}
                  </h3>
                  <p className="font-mono text-[10px] text-m2-gold uppercase tracking-widest mb-4">
                    {product.category}
                  </p>
                  <p className="text-sm text-m2-text-muted leading-relaxed font-body mb-6">
                    {product.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-8">
                    {product.tech.map((t) => (
                      <span
                        key={t}
                        className="font-mono text-[9px] bg-m2-void text-m2-text-muted px-2 py-1 uppercase tracking-widest border border-m2-border"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-m2-border">
                  <p className="font-mono text-[10px] text-m2-text-muted uppercase tracking-widest">
                    REVENUE_VECTOR: <span className="text-white">{product.revenue}</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Tech Stack */}
        <section className="py-16 px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <h2 className="font-heading text-2xl font-bold text-white">
              Technology we use
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0 border border-m2-border">
            {techStack.map((stack, i) => (
              <div
                key={stack.category}
                className={`panel-solid p-8 border-b sm:border-b-0 ${
                  (i + 1) % 3 !== 0 ? "sm:border-r" : ""
                } border-m2-border`}
              >
                <h3 className="font-mono text-[10px] text-m2-gold uppercase tracking-widest mb-6 border-b border-m2-border pb-2 inline-block">
                  {stack.category}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {stack.items.map((item) => (
                    <span
                      key={item}
                      className="font-mono text-xs bg-m2-void text-white px-3 py-1 border border-m2-border hover:border-m2-gold transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </MainLayout>
  );
}

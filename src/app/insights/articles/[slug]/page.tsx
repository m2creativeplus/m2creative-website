import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Metadata } from "next";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import PageHero, { InteriorPage } from "@/components/PageHero";
import { editorialArticles } from "@/lib/editorial";

export function generateStaticParams() {
  return editorialArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = editorialArticles.find((item) => item.slug === slug);
  if (!article) return { title: "Article Not Found | M2 Creative & Consulting" };
  return {
    title: `${article.title} | M2 Creative & Consulting`,
    description: article.excerpt,
  };
}

export default async function ArticleDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = editorialArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  return (
    <InteriorPage>
      <PageHero
        eyebrow={`M2 INSIGHTS // ${article.category.toUpperCase()}`}
        title={article.title}
        subtitle={article.excerpt}
        breadcrumbs={[
          { label: "Home", href: "/" },
          { label: "Insights", href: "/insights" },
          { label: "Articles", href: "/insights/articles" },
          { label: article.category },
        ]}
        size="md"
      />

      <article className="max-w-4xl mx-auto px-6 py-16">
        <div className="flex flex-wrap items-center gap-6 pb-8 mb-10 border-b border-white/10 text-xs font-mono text-white/60 uppercase tracking-wider">
          <span className="flex items-center gap-2">
            <Calendar className="w-4 h-4 text-[#C9A84C]" />
            {article.date}
          </span>
          <span className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#C9A84C]" />
            {article.readTime}
          </span>
          <span className="text-[#C9A84C]">{article.author}</span>
        </div>

        <div className="relative aspect-[16/9] w-full mb-12 border border-white/10 bg-[#141417] overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover"
          />
        </div>

        <div className="space-y-10">
          {article.sections.map((section) => (
            <section key={section.heading} className="space-y-4">
              <h2 className="text-2xl font-bold text-white tracking-tight">
                {section.heading}
              </h2>
              {section.body.map((paragraph, idx) => (
                <p key={idx} className="text-base leading-8 text-white/75">
                  {paragraph}
                </p>
              ))}
            </section>
          ))}
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <Link
            href="/insights/articles"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-[0.16em] text-white/70 hover:text-[#C9A84C] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to All Articles
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-[#C9A84C] px-5 py-2.5 text-xs font-bold uppercase tracking-[0.16em] text-[#09090b] hover:bg-[#e2b65d] transition-colors"
          >
            Discuss This Topic
          </Link>
        </div>
      </article>
    </InteriorPage>
  );
}

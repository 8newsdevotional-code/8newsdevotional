import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Script from "next/script";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { ArticleMeta } from "@/components/article/article-meta";
import { Breadcrumb } from "@/components/article/breadcrumb";
import { Comments } from "@/components/article/comments";
import { RelatedArticles } from "@/components/article/related-articles";
import { SocialShare } from "@/components/article/social-share";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createMetadata } from "@/lib/seo/metadata";
import { articleSchema, breadcrumbSchema } from "@/lib/seo/schema";
import { absoluteUrl } from "@/lib/utils";
import { getAdjacentArticles, getArticleBySlug, getArticles, getRelatedArticles } from "@/services/articles.service";

export const revalidate = 300;

export async function generateStaticParams() {
  const articles = await getArticles({ limit: 100 });
  return articles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) return createMetadata({ title: "Article not found", noIndex: true });
  return createMetadata({
    title: article.seoTitle ?? article.title,
    description: article.seoDescription ?? article.excerpt,
    path: `/articles/${article.slug}`,
    image: article.heroImage
  });
}

export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const article = await getArticleBySlug(slug);
  if (!article) notFound();

  const [related, adjacent] = await Promise.all([getRelatedArticles(article), getAdjacentArticles(article.slug)]);
  const breadcrumbs = [
    { name: "హోమ్", href: "/" },
    { name: article.category.name, href: `/${article.category.slug}` },
    { name: article.title, href: `/articles/${article.slug}` }
  ];

  return (
    <>
      <Script id="article-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema(article)) }} />
      <Script id="breadcrumb-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema(breadcrumbs)) }} />
      <Breadcrumb items={breadcrumbs} />
      <article>
        <section className="container grid gap-8 pb-10 lg:grid-cols-[1fr_340px]">
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <Badge style={{ backgroundColor: article.category.color }}>{article.category.name}</Badge>
                {article.tags.map((tag) => (
                  <Badge key={tag.id} variant="outline">
                    {tag.name}
                  </Badge>
                ))}
              </div>
              <h1 className="font-display text-4xl font-black leading-tight md:text-6xl">{article.title}</h1>
              {article.subtitle ? <p className="text-xl leading-8 text-muted-foreground">{article.subtitle}</p> : null}
              <ArticleMeta article={article} />
              <SocialShare title={article.title} url={absoluteUrl(`/articles/${article.slug}`)} />
            </div>
            <div className="relative aspect-[16/9] overflow-hidden rounded-lg bg-muted">
              <Image
                src={article.heroImage}
                alt={article.imageAlt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 760px"
                className="object-cover"
              />
            </div>
            <div className="article-body">
              {article.content.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div className="grid gap-3 border-y py-5 md:grid-cols-2">
              {adjacent.previous ? (
                <Button asChild variant="outline" className="h-auto justify-start py-3">
                  <Link href={`/articles/${adjacent.previous.slug}`}>
                    <ChevronLeft className="h-4 w-4" />
                    <span className="line-clamp-1">మునుపటి: {adjacent.previous.title}</span>
                  </Link>
                </Button>
              ) : null}
              {adjacent.next ? (
                <Button asChild variant="outline" className="h-auto justify-end py-3">
                  <Link href={`/articles/${adjacent.next.slug}`}>
                    <span className="line-clamp-1">తర్వాతి: {adjacent.next.title}</span>
                    <ChevronRight className="h-4 w-4" />
                  </Link>
                </Button>
              ) : null}
            </div>
            <Comments articleId={article.id} />
            <RelatedArticles articles={related} />
          </div>
          <aside className="space-y-5">
            <div className="rounded-lg border bg-card p-5 shadow-soft">
              <h2 className="mb-3 font-display text-xl font-bold">కథనం వివరాలు</h2>
              <div className="grid gap-2 text-sm text-muted-foreground">
                <span>విభాగం: {article.category.name}</span>
                <span>రచయిత: {article.author.name}</span>
                <span>చదువు సమయం: {article.readingTime} నిమిషాలు</span>
              </div>
            </div>
            <div className="rounded-lg border bg-card p-5 shadow-soft">
              <h2 className="mb-3 font-display text-xl font-bold">ట్యాగ్లు</h2>
              <div className="flex flex-wrap gap-2">
                {article.tags.map((tag) => (
                  <Link key={tag.id} href={`/search?q=${encodeURIComponent(tag.name)}`} className="rounded-md bg-muted px-3 py-2 text-sm">
                    {tag.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </section>
      </article>
    </>
  );
}

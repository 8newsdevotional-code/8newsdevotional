"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { CalendarDays, Clock, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { formatTeluguDate } from "@/lib/utils";
import type { Article } from "@/types";

export function Hero({ article }: { article: Article }) {
  return (
    <section className="relative min-h-[calc(100vh-8.2rem)] overflow-hidden bg-temple-900 text-white">
      <Image
        src={article.heroImage}
        alt={article.imageAlt}
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-55"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(29,23,17,0.90),rgba(29,23,17,0.64),rgba(29,23,17,0.26))]" />
      <div className="container relative z-10 flex min-h-[calc(100vh-8.2rem)] items-center py-12">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-3xl space-y-6"
        >
          <div className="flex flex-wrap gap-2">
            <Badge variant="accent">ప్రధాన కథనం</Badge>
            <Badge variant="secondary" className="gap-1">
              <Radio className="h-3.5 w-3.5" /> తాజా అప్‌డేట్
            </Badge>
          </div>
          <h1 className="font-display text-4xl font-black leading-tight md:text-6xl">{article.title}</h1>
          <p className="max-w-2xl text-lg leading-8 text-white/86">{article.excerpt}</p>
          <div className="flex flex-wrap items-center gap-4 text-sm text-white/78">
            <span className="flex items-center gap-2">
              <CalendarDays className="h-4 w-4" />
              {formatTeluguDate(article.publishedAt)}
            </span>
            <span className="flex items-center gap-2">
              <Clock className="h-4 w-4" />
              {article.readingTime} నిమిషాల చదువు
            </span>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button asChild size="lg">
              <Link href={`/articles/${article.slug}`}>పూర్తి కథనం చదవండి</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="border-white/40 bg-white/10 text-white hover:bg-white/20">
              <Link href="/live-darshan">లైవ్ దర్శనం</Link>
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

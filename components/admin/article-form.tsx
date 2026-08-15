"use client";

import * as React from "react";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import { saveArticleAction } from "@/actions/articles";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { slugify } from "@/lib/utils";
import type { Article, Category } from "@/types";

type ArticleFormValues = {
  title: string;
  subtitle?: string;
  slug: string;
  excerpt: string;
  content: string;
  categoryId: string;
  tagIds?: string;
  heroImageUrl: string;
  imageAlt: string;
  status: string;
  publishedAt?: string;
  featured?: boolean;
  breaking?: boolean;
  seoTitle?: string;
  seoDescription?: string;
};

export function ArticleForm({ article, categories }: { article?: Article | null; categories: Category[] }) {
  const formRef = React.useRef<HTMLFormElement>(null);
  const [pending, startTransition] = React.useTransition();
  const form = useForm<ArticleFormValues>({
    defaultValues: {
      title: article?.title ?? "",
      subtitle: article?.subtitle ?? "",
      slug: article?.slug ?? "",
      excerpt: article?.excerpt ?? "",
      content: article?.content.join("\n\n") ?? "",
      categoryId: article?.category.id ?? categories[0]?.id,
      tagIds: article?.tags.map((tag) => tag.id).join(",") ?? "",
      heroImageUrl: article?.heroImage ?? "",
      imageAlt: article?.imageAlt ?? "",
      status: article?.status ?? "draft",
      publishedAt: article?.publishedAt ? article.publishedAt.slice(0, 16) : "",
      featured: article?.featured ?? false,
      breaking: article?.breaking ?? false,
      seoTitle: article?.seoTitle ?? "",
      seoDescription: article?.seoDescription ?? ""
    }
  });

  function onValid() {
    if (!formRef.current) return;
    const data = new FormData(formRef.current);
    startTransition(async () => {
      const result = await saveArticleAction(data);
      if (result.ok) toast.success(result.message);
      else toast.error(result.message);
    });
  }

  return (
    <form ref={formRef} onSubmit={form.handleSubmit(onValid)} className="grid gap-5 rounded-lg border bg-card p-5 shadow-soft">
      {article ? <input type="hidden" name="id" value={article.id} /> : null}
      <div className="grid gap-2">
        <Label htmlFor="title">Headline</Label>
        <Input
          id="title"
          {...form.register("title", {
            required: true,
            onChange: (event) => {
              if (!form.getValues("slug")) form.setValue("slug", slugify(event.target.value));
            }
          })}
        />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="slug">Slug</Label>
          <Input id="slug" {...form.register("slug", { required: true })} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="categoryId">Category</Label>
          <Select id="categoryId" {...form.register("categoryId", { required: true })}>
            {categories.map((category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </Select>
        </div>
      </div>
      <div className="grid gap-2">
        <Label htmlFor="subtitle">Subtitle</Label>
        <Input id="subtitle" {...form.register("subtitle")} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="excerpt">Excerpt</Label>
        <Textarea id="excerpt" {...form.register("excerpt", { required: true, minLength: 40 })} />
      </div>
      <div className="grid gap-2">
        <Label htmlFor="content">Content</Label>
        <Textarea id="content" className="min-h-72" {...form.register("content", { required: true, minLength: 120 })} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="heroImageUrl">Hero Image URL</Label>
          <Input id="heroImageUrl" type="url" {...form.register("heroImageUrl", { required: true })} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="imageAlt">Image Alt</Label>
          <Input id="imageAlt" {...form.register("imageAlt", { required: true })} />
        </div>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        <div className="grid gap-2">
          <Label htmlFor="status">Status</Label>
          <Select id="status" {...form.register("status")}>
            <option value="draft">Draft</option>
            <option value="scheduled">Scheduled</option>
            <option value="published">Published</option>
            <option value="archived">Archived</option>
          </Select>
        </div>
        <div className="grid gap-2">
          <Label htmlFor="publishedAt">Publish Date</Label>
          <Input id="publishedAt" type="datetime-local" {...form.register("publishedAt")} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="tagIds">Tag IDs</Label>
          <Input id="tagIds" {...form.register("tagIds")} placeholder="uuid,uuid" />
        </div>
      </div>
      <div className="flex flex-wrap gap-4">
        <Switch label="Featured Article" {...form.register("featured")} />
        <Switch label="Breaking News" {...form.register("breaking")} />
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor="seoTitle">SEO Title</Label>
          <Input id="seoTitle" maxLength={70} {...form.register("seoTitle")} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor="seoDescription">SEO Description</Label>
          <Input id="seoDescription" maxLength={165} {...form.register("seoDescription")} />
        </div>
      </div>
      {Object.keys(form.formState.errors).length ? (
        <p className="text-sm text-destructive">Please fix the highlighted editorial fields before saving.</p>
      ) : null}
      <Button type="submit" disabled={pending} className="w-fit">
        {pending ? "Saving..." : "Save Article"}
      </Button>
    </form>
  );
}

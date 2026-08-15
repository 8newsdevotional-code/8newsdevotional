import type { Metadata } from "next";
import { defaultSeo } from "@/config/seo";
import { siteConfig } from "@/config/site";
import { absoluteUrl } from "@/lib/utils";

type SeoInput = {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  noIndex?: boolean;
};

export function createMetadata(input: SeoInput = {}): Metadata {
  const title = input.title ?? defaultSeo.title;
  const description = input.description ?? defaultSeo.description;
  const url = absoluteUrl(input.path ?? "/");
  const image = input.image ?? absoluteUrl(siteConfig.fallbackIconPath);

  return {
    title,
    description,
    keywords: defaultSeo.keywords,
    alternates: {
      canonical: url
    },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      locale: siteConfig.locale,
      type: "website",
      images: [{ url: image, width: 1200, height: 630, alt: title }]
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image]
    },
    robots: input.noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large" } }
  };
}

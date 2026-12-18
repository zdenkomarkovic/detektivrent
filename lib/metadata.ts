import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "./constants";

/**
 * Metadata helper usklađen sa title.template iz root layout-a (`%s | Detektiv Marinković`).
 * `title` prosleđujemo kao golu frazu – layout dodaje sufiks.
 * Za stranice bez sufiksa koristiti `absoluteTitle`.
 */
export function pageMeta(opts: {
  title: string;
  description: string;
  /** relativna putanja, npr. "/usluge/poligrafsko-testiranje" */
  path: string;
  absoluteTitle?: boolean;
  noIndex?: boolean;
  type?: "website" | "article";
  publishedTime?: string;
}): Metadata {
  const url = `${SITE_URL}${opts.path}`;
  const images = [
    {
      url: `${SITE_URL}/opengraph-image`,
      width: 1200,
      height: 630,
      alt: opts.title,
    },
  ];
  const openGraph: Metadata["openGraph"] =
    opts.type === "article"
      ? {
          title: opts.title,
          description: opts.description,
          url,
          siteName: SITE_NAME,
          locale: "sr_RS",
          type: "article",
          publishedTime: opts.publishedTime,
          images,
        }
      : {
          title: opts.title,
          description: opts.description,
          url,
          siteName: SITE_NAME,
          locale: "sr_RS",
          type: "website",
          images,
        };

  return {
    title: opts.absoluteTitle ? { absolute: opts.title } : opts.title,
    description: opts.description,
    alternates: { canonical: opts.path },
    openGraph,
    twitter: {
      card: "summary_large_image",
      title: opts.title,
      description: opts.description,
      images: [`${SITE_URL}/opengraph-image`],
    },
    ...(opts.noIndex ? { robots: { index: false, follow: false } } : {}),
  };
}

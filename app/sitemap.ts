import type { MetadataRoute } from "next";
import { books } from "@/data/books";
import { site } from "@/data/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/press", ...books.map((b) => `/books/${b.slug}`)].map((path) => ({
    url: `${site.url}${path}`,
  }));
}

import type { MetadataRoute } from "next";
import { siteConfig } from "@/lib/constants";

const pages = [
  "",
  "/services",
  "/submit",
  "/examples",
  "/faq",
  "/privacy",
  "/terms",
  "/contact"
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => ({
    url: `${siteConfig.url}${page}`,
    lastModified: new Date(),
    changeFrequency: page === "" ? "weekly" : "monthly",
    priority: page === "" ? 1 : 0.7
  }));
}


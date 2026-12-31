import type { MetadataRoute } from "next";
import { roles, site } from "@/content/profile";
import { resumes } from "@/content/resumes";
import { cases } from "@/content/work";

export const dynamic = "force-static";

// Tells search engines which pages exist. New roles, stories and résumés are added by themselves.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    ...roles.map(({ slug }) => `/${slug}/`),
    ...cases.map(({ slug }) => `/work/${slug}/`),
    "/resume/",
    ...resumes.map(({ slug }) => `/resume/${slug}/`),
  ].map((path) => ({ url: site + path }));
}

import type { MetadataRoute } from "next";
import { roles } from "@/content/profile";
import { resumes } from "@/content/resumes";
import { cases } from "@/content/work";

export const dynamic = "force-static";

const site = "https://laliththota2027-cmyk.github.io";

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

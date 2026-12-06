// Page titles, descriptions, social cards and structured data for every route.
// Used in the browser (SeoManager keeps <head> in step while you navigate) and at
// build time (scripts/prerender.mjs writes a static HTML file per route with these
// tags already in <head>, plus sitemap.xml), so crawlers and link previews see the
// right page without running JavaScript.

import { categoryLabels, getProject, pageProjects, type Project } from "../data/projects";
import type { Guide } from "../data/guides/types";

export const SITE = "https://www.ayushpro1428.tech";
export const AUTHOR = "Ayush Kumar";
export const DEFAULT_IMAGE = "/og-default.jpg";

export const SOCIALS = {
  github: "https://github.com/AYUSH-pro-grammer",
  linkedin: "https://www.linkedin.com/in/ayushpro1428",
  x: "https://x.com/ayushpro1428",
};

export type PageMeta = {
  path: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  type: "website" | "article" | "profile";
  noindex?: boolean;
  jsonLd: Record<string, unknown>[];
};

export const absolute = (url: string) => (/^https?:\/\//.test(url) ? url : SITE + (url.startsWith("/") ? url : "/" + url));

const person = {
  "@type": "Person",
  "@id": `${SITE}/#person`,
  name: AUTHOR,
  url: `${SITE}/`,
  image: absolute(DEFAULT_IMAGE),
  description: "Student and maker in India who designs PCBs, builds robots and makes games and web apps.",
  sameAs: [SOCIALS.github, SOCIALS.linkedin, SOCIALS.x],
  knowsAbout: ["PCB design", "KiCad", "Embedded systems", "STM32", "ESP32", "Robotics", "React", "TypeScript", "Python"],
  alumniOf: { "@type": "CollegeOrUniversity", name: "Newton School of Technology" },
};

const website = {
  "@type": "WebSite",
  "@id": `${SITE}/#website`,
  url: `${SITE}/`,
  name: AUTHOR,
  author: { "@id": `${SITE}/#person` },
};

const crumbs = (items: [string, string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: items.map(([name, path], i) => ({
    "@type": "ListItem",
    position: i + 1,
    name,
    item: absolute(path),
  })),
});

const clip = (text: string, max = 160) => {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return cut.slice(0, cut.lastIndexOf(" ")).replace(/[,;:.\s]+$/, "") + "…";
};

const page = (
  path: string,
  title: string,
  description: string,
  extra: Partial<PageMeta> = {},
): PageMeta => ({
  path,
  title,
  description,
  image: DEFAULT_IMAGE,
  imageAlt: "Ayush Kumar's self-balancing robot",
  type: "website",
  jsonLd: [],
  ...extra,
});

const staticPages: Record<string, PageMeta> = {
  "/": page(
    "/",
    "Ayush Kumar — PCBs, robots and games",
    "Ayush Kumar designs PCBs, builds robots and makes games. Self-balancing bot, STM32 motor driver, custom dev boards, keyboards and more, with build guides.",
    { type: "profile", jsonLd: [website, person] },
  ),
  "/about": page(
    "/about",
    "About Ayush Kumar",
    "B.Tech CSE student at Newton School of Technology who designs PCBs, builds robots and ships web apps. Education, experience and certificates.",
    { type: "profile", jsonLd: [person, crumbs([["Home", "/"], ["About", "/about"]])] },
  ),
  "/projects": page(
    "/projects",
    "Projects — Ayush Kumar",
    "Hardware, software and games by Ayush Kumar: motor drivers, flight controllers, dev boards, keyboards, robots, study apps and more.",
    { jsonLd: [crumbs([["Home", "/"], ["Projects", "/projects"]])] },
  ),
  "/stack": page(
    "/stack",
    "Tech stack — Ayush Kumar",
    "The languages, frameworks and tools Ayush Kumar uses for web apps, data work and hardware: React, Python, FastAPI, KiCad and more.",
    { jsonLd: [crumbs([["Home", "/"], ["Stack", "/stack"]])] },
  ),
  "/contact": page(
    "/contact",
    "Contact — Ayush Kumar",
    "Get in touch with Ayush Kumar about a project, a build or an opportunity — email, GitHub, LinkedIn, X or the contact form.",
    { jsonLd: [crumbs([["Home", "/"], ["Contact", "/contact"]])] },
  ),
  "/privacy": page("/privacy", "Privacy Policy — Ayush Kumar", "What information this site collects (very little), who handles it and how to ask for it to be deleted."),
  "/cookies": page("/cookies", "Cookie Policy — Ayush Kumar", "This site sets no cookies and runs no analytics or ads. Here is what the third-party services it uses do."),
  "/ProjectA": page(
    "/ProjectA",
    "Advocate Manju Prajapati website — case study",
    "How I built and marketed a website for an advocate's legal practice in Noida: SEO, Google Ads and a mobile-first design.",
  ),
  "/blog": page(
    "/blog",
    "Blog: build logs and guides — Ayush Kumar",
    "Everything Ayush Kumar has built — boards, robots, websites and games — with step-by-step build guides written from his project journals.",
    {
      jsonLd: [
        {
          "@type": "Blog",
          "@id": `${SITE}/blog#blog`,
          url: `${SITE}/blog`,
          name: "Ayush Kumar — build logs and guides",
          author: { "@id": `${SITE}/#person` },
        },
        crumbs([["Home", "/"], ["Blog", "/blog"]]),
      ],
    },
  ),
};

const MONTHS: Record<string, string> = {
  Jan: "01", Feb: "02", Mar: "03", Apr: "04", May: "05", Jun: "06",
  Jul: "07", Aug: "08", Sep: "09", Oct: "10", Nov: "11", Dec: "12",
};

/** "22 Mar 2026" → "2026-03-22"; anything else → undefined. */
const isoDate = (d?: string) => {
  const m = d?.match(/^(\d{1,2}) ([A-Z][a-z]{2})[a-z]* (\d{4})$/);
  return m && MONTHS[m[2]] ? `${m[3]}-${MONTHS[m[2]]}-${m[1].padStart(2, "0")}` : undefined;
};

export const blogPath = (p: Project) => `/blog/${p.postPath ?? p.slug}`;

function projectMeta(p: Project, guide?: Guide): PageMeta {
  const path = blogPath(p);
  const withGuide = p.hasGuide || !!guide;
  const title = `${p.title}${withGuide ? " — build guide" : ""} | Ayush Kumar`;
  const lead = p.about?.[0] ?? "";
  const description = clip(
    withGuide ? `${p.tagline} Step-by-step guide from my build journal.` : lead ? `${p.tagline} ${lead}` : p.tagline,
  );
  const image = p.cover ?? DEFAULT_IMAGE;
  const dates = (guide?.steps ?? []).map((s) => isoDate(s.date)).filter((d): d is string => !!d).sort();

  const article: Record<string, unknown> = {
    "@type": "BlogPosting",
    "@id": `${absolute(path)}#article`,
    headline: withGuide ? `${p.title}: build guide` : p.title,
    description,
    url: absolute(path),
    mainEntityOfPage: absolute(path),
    image: absolute(image),
    author: { "@id": `${SITE}/#person`, "@type": "Person", name: AUTHOR, url: `${SITE}/` },
    publisher: { "@type": "Person", name: AUTHOR, url: `${SITE}/` },
    isPartOf: { "@id": `${SITE}/blog#blog` },
    articleSection: categoryLabels[p.category],
    keywords: (p.tech ?? []).join(", "),
    inLanguage: "en",
  };
  if (dates.length) {
    article.datePublished = dates[0];
    article.dateModified = dates[dates.length - 1];
  }
  if (p.github) article.sameAs = [p.github];

  return {
    path,
    title,
    description,
    image,
    imageAlt: p.title,
    type: "article",
    jsonLd: [article, crumbs([["Home", "/"], ["Blog", "/blog"], [p.title, path]])],
  };
}

const notFound = (path: string): PageMeta =>
  page(path, "Page not found — Ayush Kumar", "This page doesn't exist.", { noindex: true });

/** Meta for any path on the main site. Pass guides at build time to add article dates. */
export function metaFor(pathname: string, guides?: Record<string, Guide>): PageMeta {
  const path = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (staticPages[path]) return staticPages[path];

  const m = path.match(/^\/blog\/([^/]+)$/);
  if (m) {
    const p = getProject(m[1]) ?? pageProjects.find((q) => q.postPath === m[1]);
    if (p?.hasPage) return projectMeta(p, guides?.[p.slug]);
  }
  return notFound(path);
}

/** Every page that should be crawled, in sitemap order. */
export function allPaths(): string[] {
  return [
    "/",
    "/about",
    "/projects",
    "/stack",
    "/contact",
    "/blog",
    ...pageProjects.map(blogPath),
    "/privacy",
    "/cookies",
  ];
}

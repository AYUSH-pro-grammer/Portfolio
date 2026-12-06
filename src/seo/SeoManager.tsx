import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { absolute, metaFor, type PageMeta } from "./meta";

const setMeta = (attr: "name" | "property", key: string, content: string) => {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.content = content;
};

const setLink = (rel: string, href: string) => {
  let el = document.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]`);
  if (!el) {
    el = document.createElement("link");
    el.rel = rel;
    document.head.appendChild(el);
  }
  el.href = href;
};

function applyMeta(m: PageMeta) {
  const url = absolute(m.path);
  const image = absolute(m.image);
  document.title = m.title;
  setMeta("name", "description", m.description);
  setMeta("name", "robots", m.noindex ? "noindex, follow" : "index, follow, max-image-preview:large");
  setLink("canonical", url);
  setMeta("property", "og:type", m.type);
  setMeta("property", "og:title", m.title);
  setMeta("property", "og:description", m.description);
  setMeta("property", "og:url", url);
  setMeta("property", "og:image", image);
  setMeta("property", "og:image:alt", m.imageAlt);
  setMeta("name", "twitter:title", m.title);
  setMeta("name", "twitter:description", m.description);
  setMeta("name", "twitter:image", image);
  setMeta("name", "twitter:image:alt", m.imageAlt);

  let ld = document.getElementById("seo-jsonld");
  if (!m.jsonLd.length) {
    ld?.remove();
    return;
  }
  if (!ld) {
    ld = document.createElement("script");
    ld.id = "seo-jsonld";
    ld.setAttribute("type", "application/ld+json");
    document.head.appendChild(ld);
  }
  ld.textContent = JSON.stringify({ "@context": "https://schema.org", "@graph": m.jsonLd });
}

/** Keeps the page title, description, canonical URL and social tags in step with the route. */
export default function SeoManager() {
  const { pathname } = useLocation();
  useEffect(() => {
    applyMeta(metaFor(pathname));
  }, [pathname]);
  return null;
}

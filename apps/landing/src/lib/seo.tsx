import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { DEFAULT_SEO, PORTAL_URLS, type SeoMetadata } from "@sync-platform/config";

export interface SeoOverrides extends Partial<SeoMetadata> {
  /** Path used to build the canonical/OG URL; defaults to the current location. */
  path?: string;
  robots?: string;
}

interface SeoContextValue {
  setSEO: (overrides: SeoOverrides) => void;
}

const SeoContext = createContext<SeoContextValue | null>(null);

function setMetaTag(attr: "name" | "property", key: string, content: string) {
  let tag = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attr, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute("content", content);
}

function setCanonicalLink(href: string) {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement("link");
    link.setAttribute("rel", "canonical");
    document.head.appendChild(link);
  }
  link.setAttribute("href", href);
}

/**
 * Owns document head updates for every route. Pages call useSEO() instead of
 * touching document.title/meta directly, so title/description/canonical/OG/
 * Twitter/robots stay centralized here rather than duplicated per page.
 */
export function SEOProvider({ children }: { children: ReactNode }) {
  const [overrides, setSEO] = useState<SeoOverrides>({});

  useEffect(() => {
    const title = overrides.title ?? DEFAULT_SEO.title;
    const description = overrides.description ?? DEFAULT_SEO.description;
    const keywords = overrides.keywords ?? DEFAULT_SEO.keywords;
    const robots = overrides.robots ?? "index, follow";
    const canonical = `${PORTAL_URLS.platform}${overrides.path ?? window.location.pathname}`;

    document.title = title;
    setMetaTag("name", "description", description);
    if (keywords?.length) setMetaTag("name", "keywords", keywords.join(", "));
    setMetaTag("name", "robots", robots);
    setMetaTag("name", "twitter:title", title);
    setMetaTag("name", "twitter:description", description);
    setMetaTag("property", "og:title", title);
    setMetaTag("property", "og:description", description);
    setMetaTag("property", "og:url", canonical);
    setCanonicalLink(canonical);
  }, [overrides]);

  return <SeoContext.Provider value={{ setSEO }}>{children}</SeoContext.Provider>;
}

export function useSEO(overrides: SeoOverrides) {
  const ctx = useContext(SeoContext);
  if (!ctx) throw new Error("useSEO must be used within SEOProvider");

  const { title, description, path } = overrides;
  useEffect(() => {
    ctx.setSEO(overrides);
    // Re-run only when the meaningful identity of this page's SEO changes.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [title, description, path]);
}

// Site-wide UI strings (top bar, footer) and the EN <-> ES path map.
//
// Spanish pages live under /es/. Not every page has a Spanish twin yet (the blog
// and PHV Prep UK are English-only), so the language switch only points at a
// real counterpart and otherwise falls back to the other language's home page.

export type SiteLang = "en" | "es";

export const ui = {
  en: {
    nav: {
      tools: "Tools",
      products: "Products",
      blog: "Blog",
      about: "About",
    },
    navLabel: "Main",
    menu: "Menu",
    home: "Yongchivo — home",
    switchLabel: "Leer en español",
    switchShort: "ES",
    builtWith: "Built with",
    contact: "Contact",
    aboutUs: "About us",
    socials: "Social links",
  },
  es: {
    nav: {
      tools: "Herramientas",
      products: "Productos",
      blog: "Blog (EN)",
      about: "Nosotros",
    },
    navLabel: "Principal",
    menu: "Menú",
    home: "Yongchivo — inicio",
    switchLabel: "Read in English",
    switchShort: "EN",
    builtWith: "Hecho con",
    contact: "Contacto",
    aboutUs: "Sobre nosotros",
    socials: "Redes sociales",
  },
} as const;

/** Prefixes a path for the given language: localize("/about/", "es") -> "/es/about/". */
export function localize(path: string, lang: SiteLang): string {
  if (lang === "en") return path;
  return path === "/" ? "/es/" : `/es${path}`;
}

// Paths (without the /es prefix) that exist in BOTH languages.
const BILINGUAL = /^\/(?:|products(?:\/[a-z0-9-]+)?|about|tools|convert(?:\/.*)?|analytics(?:\/.*)?|games(?:\/[a-z-]+)?)\/?$/;

/**
 * The same page in the other language, or that language's home page when the
 * current page has no translation.
 */
export function alternatePath(pathname: string): string {
  const isEs = pathname === "/es" || pathname.startsWith("/es/");
  const base = isEs ? pathname.slice(3) || "/" : pathname;
  if (!BILINGUAL.test(base)) return isEs ? "/" : "/es/";
  return isEs ? base : localize(base, "es");
}

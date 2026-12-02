// Yongchivo Ltd's products, in one place, in both languages.
//
// Drives /products/ (the cards) AND the detail pages at /products/<slug>/ and
// /es/products/<slug>/. PHV Prep UK has its own hand-built section
// (/phv-prep-uk/), so it sets `detailHref` and gets no generated page.
//
// ORDER: as shown on the page, within each section.
//
// Copy rules: facts only, in the company's voice ("we"). No user numbers,
// ratings or claims we can't back up.

import { PHV_PREP_UK } from "../config";

export type SiteLang = "en" | "es";
type Localized<T> = Record<SiteLang, T>;

export type ProductSection = "apps" | "tools";
export type ProductStatus = "live" | "soon";

export interface ProductLink {
  href: Localized<string>;
  label: Localized<string>;
  /** Opens another site (the stores, tools.yongchivo.com) in a new tab. */
  external?: boolean;
}

export interface Product {
  slug: string;
  section: ProductSection;
  status: ProductStatus;
  /** Path under public/. */
  cover: string;
  title: Localized<string>;
  /** One or two sentences for the card. */
  summary: Localized<string>;
  /** Overrides the status pill text (e.g. "Coming soon · iOS & Android"). */
  statusText?: Localized<string>;
  /** Hand-built detail page; when set, no page is generated from `body`. */
  detailHref?: Localized<string>;
  /** Card label for the link to the detail page (default: "Details"). */
  detailLabel?: Localized<string>;
  /** Paragraphs for the generated detail page. */
  body?: Localized<string[]>;
  /** Optional titled bullet lists under the paragraphs. */
  highlights?: Localized<{ heading: string; items: string[] }[]>;
  /** What you can do with it today: the store links, or the tool itself. */
  actions?: ProductLink[];
  /** Further reading on the detail page, e.g. the blog post about it. */
  more?: ProductLink[];
}

const same = (href: string): Localized<string> => ({ en: href, es: href });
const post = (slug: string): ProductLink => ({
  href: same(`/blog/${slug}/`),
  label: { en: "Read the write-up", es: "Leer el artículo (en inglés)" },
});

export const products: Product[] = [
  {
    slug: "phv-prep-uk",
    section: "apps",
    status: "live",
    cover: "/phv-prep-uk.webp",
    title: same("PHV Prep UK"),
    summary: {
      en: "Exam preparation for West Midlands private hire (“taxi badge”) licensing tests: practice questions, timed mock exams and an AI tutor.",
      es: "Preparación para los exámenes de licencia de private hire («taxi badge») de West Midlands: preguntas de práctica, simulacros cronometrados y un tutor de IA.",
    },
    statusText: { en: "Live · iOS & Android", es: "Disponible · iOS y Android" },
    // English-only section; the Spanish site links to it too.
    detailHref: same("/phv-prep-uk/"),
    detailLabel: { en: "Guides and app details", es: "Guías y detalles de la app (en inglés)" },
    actions: [
      { href: same(PHV_PREP_UK.appStore), label: same("App Store"), external: true },
      { href: same(PHV_PREP_UK.googlePlay), label: same("Google Play"), external: true },
    ],
  },
  {
    // Neutral slug: the app's final name isn't chosen yet. When it is, add
    // /products/<name>/ and 301 /products/goals-app/ to it.
    slug: "goals-app",
    section: "apps",
    status: "soon",
    cover: "/meti-cover.webp",
    title: { en: "Goals & habits app (working title)", es: "App de objetivos y hábitos (nombre provisional)" },
    summary: {
      en: "A goals and habits app with a small neon mascot. Goals have a deadline and count down on home-screen widgets (iOS and Android) and on the iPhone Lock Screen; habits repeat and never expire. Completing a goal triggers a celebration that scales with how long you worked for it, with no random rewards. The free version works with no account and no internet connection.",
      es: "Una app de objetivos y hábitos con una pequeña mascota de neón. Los objetivos tienen fecha límite y cuentan los días en widgets de la pantalla de inicio (iOS y Android) y en la pantalla de bloqueo del iPhone; los hábitos se repiten y no caducan. Al alcanzar un objetivo llega una celebración que crece con el tiempo que le has dedicado, sin premios al azar. La versión gratuita funciona sin cuenta y sin conexión a internet.",
    },
    statusText: { en: "In development · not yet available", es: "En desarrollo · aún no disponible" },
    body: {
      en: [
        "A goals and habits app with a small neon mascot that keeps you honest. Goals have a deadline and count down on home-screen widgets (iOS and Android) and on the iPhone Lock Screen. Habits repeat and never expire. Completing a goal triggers a celebration that scales with how long you worked for it, with no random rewards.",
        "The app is in development for iOS and Android and is not available yet. Its final name hasn't been chosen. Privacy policy coming before launch.",
      ],
      es: [
        "Una app de objetivos y hábitos con una pequeña mascota de neón que se asegura de que no se te olviden. Los objetivos tienen fecha límite y cuentan los días en widgets de la pantalla de inicio (iOS y Android) y en la pantalla de bloqueo del iPhone. Los hábitos se repiten y no caducan. Al alcanzar un objetivo llega una celebración que crece con el tiempo que le has dedicado, sin premios al azar.",
        "La app está en desarrollo para iOS y Android y todavía no está disponible. Aún no tiene nombre definitivo. La política de privacidad se publicará antes del lanzamiento.",
      ],
    },
    highlights: {
      en: [
        {
          heading: "Privacy by design",
          items: [
            "The free version works with no account and no internet connection: your goals stay on your phone.",
            "Pro is an optional subscription: it uses a connection and an account, and, only if you turn it on, the AI assistant sends your goals, habits and notes to our AI provider (Anthropic) to answer you.",
            "No analytics, no ads.",
            "Widgets are given only the data they need.",
            "On the Lock Screen, goal titles are hidden by default.",
            "Tapping a widget opens the app through validated links that can only navigate, never change anything.",
            "No log ever contains what you write.",
          ],
        },
        {
          heading: "On both platforms",
          items: [
            "Home-screen widgets on iOS and Android, and Lock Screen widgets on iPhone.",
            "Works with VoiceOver and TalkBack, Dynamic Type and reduced motion.",
            "The mascot and its celebrations are drawn in code.",
          ],
        },
      ],
      es: [
        {
          heading: "Privacidad desde el diseño",
          items: [
            "La versión gratuita funciona sin cuenta y sin conexión a internet: tus objetivos se quedan en tu móvil.",
            "Pro es una suscripción opcional: usa conexión y una cuenta y, solo si lo activas, el asistente de IA envía tus objetivos, hábitos y notas a nuestro proveedor de IA (Anthropic) para responderte.",
            "Sin analítica y sin anuncios.",
            "Los widgets reciben solo los datos que necesitan.",
            "En la pantalla de bloqueo, los títulos de los objetivos están ocultos por defecto.",
            "Al tocar un widget, la app se abre mediante enlaces validados que solo pueden navegar, nunca cambiar nada.",
            "Ningún registro contiene lo que escribes.",
          ],
        },
        {
          heading: "En las dos plataformas",
          items: [
            "Widgets en la pantalla de inicio en iOS y Android, y en la pantalla de bloqueo del iPhone.",
            "Funciona con VoiceOver y TalkBack, texto dinámico y movimiento reducido.",
            "La mascota y sus celebraciones están dibujadas con código.",
          ],
        },
      ],
    },
    more: [post("building-meti-goals-app")],
  },
  {
    slug: "yongchivo-tools",
    section: "tools",
    status: "live",
    cover: "/tools-cover.webp",
    title: same("Yongchivo Tools"),
    summary: {
      en: "A hub of free, bilingual (EN/ES) cybersecurity micro-tools at tools.yongchivo.com — password, subnet, EXIF and PDF-metadata utilities that run in the browser, plus a Security Headers Checker and a Breach Checker on Cloudflare Workers.",
      es: "Un hub de micro-herramientas de ciberseguridad gratuitas y bilingües en tools.yongchivo.com: contraseñas, subredes, EXIF y metadatos de PDF en el navegador, más un verificador de cabeceras de seguridad y un comprobador de filtraciones en Cloudflare Workers.",
    },
    body: {
      en: [
        "A hub of free cybersecurity micro-tools at tools.yongchivo.com, in English and Spanish (mirrored under /es/), built on Astro and Tailwind on Cloudflare Workers.",
        "Most of the tools run entirely in your browser, so nothing you type leaves your device. Two are the honest exception: the Security Headers Checker has to request the site you're checking, and the Breach Checker queries the XposedOrNot breach database. In both cases nothing is logged or stored — the data only exists in memory for that one request.",
      ],
      es: [
        "Un hub de micro-herramientas de ciberseguridad gratuitas en tools.yongchivo.com, en inglés y en español (en /es/), hecho con Astro y Tailwind sobre Cloudflare Workers.",
        "La mayoría de las herramientas funcionan por completo en tu navegador, así que nada de lo que escribes sale de tu dispositivo. Hay dos excepciones, y lo decimos claro: el verificador de cabeceras tiene que hacer una petición a la web que compruebas, y el comprobador de filtraciones consulta la base de datos de XposedOrNot. En los dos casos no se registra ni se guarda nada: los datos solo existen en memoria durante esa petición.",
      ],
    },
    highlights: {
      en: [
        {
          heading: "Security",
          items: [
            "SSRF protection in the Security Headers Checker: private IP ranges, localhost, the cloud metadata address, non-HTTP schemes, embedded credentials and non-standard ports are blocked — and every redirect hop is re-validated.",
          ],
        },
      ],
      es: [
        {
          heading: "Seguridad",
          items: [
            "Protección frente a SSRF en el verificador de cabeceras: se bloquean rangos de IP privados, localhost, la dirección de metadatos de la nube, esquemas que no son HTTP, credenciales en la URL y puertos no estándar, y se vuelve a validar cada salto de redirección.",
          ],
        },
      ],
    },
    actions: [
      {
        href: { en: "https://tools.yongchivo.com", es: "https://tools.yongchivo.com/es" },
        label: { en: "Open Yongchivo Tools", es: "Abrir Yongchivo Tools" },
        external: true,
      },
    ],
    more: [post("yongchivo-tools-launch")],
  },
  {
    slug: "file-converter",
    section: "tools",
    status: "live",
    cover: "/convert-cover.webp",
    title: { en: "File Converter — Private, In-Browser", es: "Conversor de archivos — Privado, en el navegador" },
    summary: {
      en: "Convert images (PNG, JPG, WebP, HEIC) and data formats (CSV, JSON, YAML, XML) entirely in your browser — nothing is ever uploaded. Bilingual (EN/ES), with a dedicated page per conversion.",
      es: "Convierte imágenes (PNG, JPG, WebP, HEIC) y formatos de datos (CSV, JSON, YAML, XML) por completo en tu navegador: nunca se sube nada. Bilingüe (EN/ES), con una página propia para cada conversión.",
    },
    body: {
      en: [
        "A file converter where every conversion runs in your browser with WebAssembly. The file you pick never leaves your device: there's no upload, no server-side processing and nothing to log — because there's no server to upload to.",
        "Each conversion has its own page (/convert/png-to-jpg, /convert/heic-to-jpg…), in English and Spanish, and most pairs work in both directions.",
      ],
      es: [
        "Un conversor de archivos en el que cada conversión se hace en tu navegador con WebAssembly. El archivo que eliges nunca sale de tu dispositivo: no hay subida, ni procesamiento en un servidor, ni nada que registrar, porque no hay ningún servidor al que subirlo.",
        "Cada conversión tiene su propia página (/convert/png-to-jpg, /convert/heic-to-jpg…), en inglés y en español, y la mayoría de pares funcionan en los dos sentidos.",
      ],
    },
    highlights: {
      en: [
        {
          heading: "What it converts",
          items: [
            "Images — PNG, JPG and WebP in every direction, plus HEIC (decode-only, on purpose).",
            "Data — CSV, JSON, YAML and XML between each other.",
            "PDF — images to PDF and PDF to images, plus merge, split, rotate and compress.",
            "Audio and video — MP3, WAV, M4A, FLAC, OGG, MOV, MP4, WebM and GIF.",
          ],
        },
        {
          heading: "How it works",
          items: [
            "HEIC with libheif-js instead of heic2any: heic2any needs 'unsafe-eval' in the CSP; libheif-js only needs 'wasm-unsafe-eval', so the strict policy stays intact. Its ~1.4 MB decoder only loads on the HEIC pages.",
            "PDF tools are their own kind of operation (many files in, one out) instead of being forced into the from → to model.",
            "Audio and video use single-threaded FFmpeg.wasm; its ~32 MB core is served from our own storage and only downloads the first time you convert audio or video.",
          ],
        },
      ],
      es: [
        {
          heading: "Qué convierte",
          items: [
            "Imágenes — PNG, JPG y WebP en todas las direcciones, más HEIC (solo lectura, a propósito).",
            "Datos — CSV, JSON, YAML y XML entre sí.",
            "PDF — de imágenes a PDF y de PDF a imágenes, además de unir, dividir, rotar y comprimir.",
            "Audio y vídeo — MP3, WAV, M4A, FLAC, OGG, MOV, MP4, WebM y GIF.",
          ],
        },
        {
          heading: "Cómo funciona",
          items: [
            "HEIC con libheif-js en lugar de heic2any: heic2any necesita 'unsafe-eval' en la CSP; libheif-js solo necesita 'wasm-unsafe-eval', así que la política estricta sigue intacta. Su decodificador de ~1,4 MB solo se carga en las páginas de HEIC.",
            "Las herramientas de PDF son un tipo de operación propio (muchos archivos entran, uno sale) en lugar de forzarlas en el modelo origen → destino.",
            "El audio y el vídeo usan FFmpeg.wasm de un solo hilo; su núcleo de ~32 MB se sirve desde nuestro propio almacenamiento y solo se descarga la primera vez que conviertes audio o vídeo.",
          ],
        },
      ],
    },
    actions: [
      {
        href: { en: "/convert/", es: "/es/convert/" },
        label: { en: "Open the converter", es: "Abrir el conversor" },
      },
    ],
    more: [post("building-a-browser-file-converter")],
  },
  {
    slug: "analytics-dashboard",
    section: "tools",
    status: "live",
    cover: "/analytics-cover.webp",
    title: { en: "Analytics Dashboard", es: "Panel de analítica" },
    summary: {
      en: "Drop in your Google Search Console, App Store Connect or Google Play Console CSV exports and see what their own dashboards don't show: CTR against position, conversion funnels and side-by-side date ranges. Runs entirely in the browser.",
      es: "Suelta tus exportaciones CSV de Google Search Console, App Store Connect o Google Play Console y mira lo que sus propios paneles no enseñan: CTR frente a posición, embudos de conversión y periodos lado a lado. Todo en el navegador.",
    },
    body: {
      en: [
        "Upload your platform exports and see what the native dashboards don't show you — 100% in your browser, nothing uploaded. Your files never leave your device.",
      ],
      es: [
        "Sube las exportaciones de tus plataformas y mira lo que los paneles nativos no te enseñan: 100% en tu navegador, sin subir nada. Tus archivos nunca salen de tu dispositivo.",
      ],
    },
    highlights: {
      en: [
        {
          heading: "Dashboards",
          items: [
            "Google Search Console — a Queries or Pages export: summary totals, a sortable table, a CTR-vs-position scatter and a ranking distribution, plus two-file comparison.",
            "App Store Connect — a Sales and Trends or App Analytics export: downloads and proceeds over time, the conversion funnel, day-of-week performance and source breakdown.",
            "Google Play Console — an Installs, Store performance or Earnings report: installs and uninstalls over time, the store listing funnel, net earnings and day-of-week performance.",
          ],
        },
      ],
      es: [
        {
          heading: "Paneles",
          items: [
            "Google Search Console — una exportación de Consultas o Páginas: totales, tabla ordenable, dispersión CTR-posición y distribución de posiciones, más comparación de dos archivos.",
            "App Store Connect — una exportación de Ventas y tendencias o de Analíticas: descargas e ingresos en el tiempo, embudo de conversión, rendimiento por día de la semana y reparto por origen.",
            "Google Play Console — un informe de Instalaciones, Rendimiento de la ficha o Ingresos: instalaciones y desinstalaciones en el tiempo, embudo de la ficha, ingresos netos y rendimiento por día de la semana.",
          ],
        },
      ],
    },
    actions: [
      {
        href: { en: "/analytics/", es: "/es/analytics/" },
        label: { en: "Open the dashboard", es: "Abrir el panel" },
      },
    ],
    more: [post("analytics-dashboard-play-console")],
  },
];

/** Where a product's card links to: its own section, or the generated page. */
export function productHref(product: Product, lang: SiteLang): string {
  if (product.detailHref) return product.detailHref[lang];
  return lang === "es" ? `/es/products/${product.slug}/` : `/products/${product.slug}/`;
}

/** Products that get a generated detail page. */
export const generatedProducts = (): Product[] => products.filter((p) => !p.detailHref && p.body);

export const statusLabel: Record<ProductStatus, Localized<string>> = {
  live: { en: "Live", es: "En línea" },
  soon: { en: "Coming soon", es: "Próximamente" },
};

export const sectionInfo: Record<ProductSection, { tone: "cyan" | "magenta"; title: Localized<string> }> = {
  apps: { tone: "magenta", title: { en: "Mobile apps", es: "Apps móviles" } },
  tools: { tone: "cyan", title: { en: "Free web tools", es: "Herramientas web gratuitas" } },
};

import type { Metadata, Viewport } from "next";
import { Archivo, Sora } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import Motion from "@/components/motion/Motion";
import { Curtain } from "@/components/motion/Transition";
import Cursor from "@/components/Cursor";
import { copy, contact } from "@/content/site";
import { hasLocale, locales, siteUrl, t } from "@/lib/i18n";

const sans = Sora({ subsets: ["latin"], weight: ["400", "500", "600", "700"], variable: "--font-sans", display: "swap" });
// Wide, heavy display face for the hero lettering (same family and width axis as the Ponente demo).
const wide = Archivo({ subsets: ["latin"], axes: ["wdth"], variable: "--font-wide", display: "swap" });

export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

export const viewport: Viewport = {
  themeColor: "#05070c",
  colorScheme: "dark",
};

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t(copy.meta.title, lang), template: "%s — AC Web Studio" },
    description: t(copy.meta.description, lang),
    alternates: { canonical: `/${lang}`, languages: { it: "/it", en: "/en", "x-default": "/it" } },
    openGraph: {
      type: "website",
      siteName: "AC Web Studio",
      locale: lang === "it" ? "it_IT" : "en_GB",
      title: t(copy.meta.title, lang),
      description: t(copy.meta.description, lang),
      images: [{ url: "/media/nova/cover.webp", width: 1920, height: 1080 }],
    },
    twitter: { card: "summary_large_image" },
  };
}

// Hides the hero words before first paint so the entrance can play; a failsafe reveals them.
const introScript = `(function(){try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches){var d=document.documentElement;d.classList.add('intro');setTimeout(function(){d.classList.remove('intro')},3000)}}catch(e){}})()`;

export default async function LangLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const n = copy.nav;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "AC Web Studio",
    url: `${siteUrl}/${lang}`,
    email: contact.email,
    description: t(copy.meta.description, lang),
    areaServed: ["Novara", "Verbano-Cusio-Ossola", "Arona", "Borgomanero", "Varese", "Milano"].map((name) => ({ "@type": "City", name })),
    sameAs: [contact.instagram],
  };

  return (
    <html lang={lang} className={`${sans.variable} ${wide.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: introScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      </head>
      <body>
        <a className="skip" href="#main">
          {t(n.skip, lang)}
        </a>
        <Nav
          lang={lang}
          email={contact.email}
          labels={{
            work: t(n.work, lang),
            services: t(n.services, lang),
            process: t(n.process, lang),
            about: t(n.about, lang),
            contact: t(n.contact, lang),
            cta: t(copy.hero.secondary, lang),
            menu: t(n.menu, lang),
            close: t(n.close, lang),
            home: t(n.home, lang),
            switchLang: t(n.switchLang, lang),
          }}
        />
        {children}
        <Footer lang={lang} />
        <Curtain />
        <Cursor />
        <Motion />
      </body>
    </html>
  );
}

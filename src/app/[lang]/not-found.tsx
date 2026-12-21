import Link from "next/link";
import { lang as rootLang } from "next/root-params";
import { copy } from "@/content/site";
import { defaultLocale, hasLocale, t } from "@/lib/i18n";
import { Arrow } from "@/components/Icons";

export default async function NotFound() {
  const value = await rootLang().catch(() => defaultLocale);
  const lang = value && hasLocale(value) ? value : defaultLocale;
  return (
    <main id="main" className="wrap nf">
      <span className="label num">404</span>
      <h1 className="display">{t(copy.notFound.title, lang)}</h1>
      <Link className="btn btn-primary" href={`/${lang}`} style={{ width: "fit-content" }}>
        {t(copy.notFound.back, lang)}
        <Arrow />
      </Link>
    </main>
  );
}

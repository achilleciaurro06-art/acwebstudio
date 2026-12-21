export const locales = ["it", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "it";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** A string in both site languages. */
export type L = Record<Locale, string>;

export const t = (value: L, lang: Locale) => value[lang];

export const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "https://madebyac.art";

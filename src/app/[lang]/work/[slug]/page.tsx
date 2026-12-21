import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { CSSProperties } from "react";
import Words from "@/components/Words";
import { Film } from "@/components/Media";
import { TransitionLink } from "@/components/motion/Transition";
import { Arrow, ArrowLeft, ArrowUpRight } from "@/components/Icons";
import { copy } from "@/content/site";
import { getProject, nextProject, projects, type Media } from "@/content/projects";
import { hasLocale, locales, t, type Locale } from "@/lib/i18n";

export const dynamicParams = false;
export const generateStaticParams = () => locales.flatMap((lang) => projects.map((p) => ({ lang, slug: p.slug })));

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !hasLocale(lang)) return {};
  const image = p.cover.kind === "image" ? p.cover.src : p.cover.kind === "video" ? p.cover.poster : undefined;
  return {
    title: `${p.title} — ${t(p.category, lang)}`,
    description: t(p.summary, lang),
    alternates: {
      canonical: `/${lang}/work/${slug}`,
      languages: { it: `/it/work/${slug}`, en: `/en/work/${slug}` },
    },
    openGraph: { title: p.title, description: t(p.summary, lang), images: image ? [image] : undefined },
  };
}

function Cover({ media, lang, note }: { media: Media; lang: Locale; note: string }) {
  if (media.kind === "image")
    return <Image src={media.src} alt={t(media.alt, lang)} fill priority sizes="100vw" quality={85} />;
  if (media.kind === "video")
    return <video src={media.src} poster={media.poster} muted loop playsInline autoPlay aria-label={t(media.alt, lang)} />;
  return (
    <div className="ph" role="img" aria-label={t(media.alt, lang)}>
      <span className="ph-word">{media.label}</span>
      <span className="ph-note">{note}</span>
    </div>
  );
}

export default async function CaseStudy({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  const p = getProject(slug);
  if (!p || !hasLocale(lang)) notFound();
  const cs = copy.caseStudy;
  const next = nextProject(slug);
  const nextImage = next.cover.kind === "image" ? next.cover.src : next.cover.kind === "video" ? next.cover.poster : null;
  let n = 0;
  const step = () => String(++n).padStart(2, "0");

  return (
    <main id="main" className="cs" data-theme={p.theme.name} style={{ "--accent": p.theme.accent } as CSSProperties}>
      {/* 1. Cover */}
      <section className="cs-cover" aria-labelledby="cs-title">
        <div className="cs-cover-media">
          <Cover media={p.cover} lang={lang} note={t(cs.placeholder, lang)} />
        </div>
        <div className="wrap">
          <TransitionLink href={`/${lang}#work`} className="cs-back" data-intro-fade>
            <ArrowLeft />
            {t(cs.back, lang)}
          </TransitionLink>
          <Words as="h1" id="cs-title" text={p.title} className="display" intro />
          <div className="cs-cover-meta" data-intro-fade>
            <span className="num">
              {p.index} / {String(projects.length).padStart(2, "0")}
            </span>
            <span>{t(p.category, lang)}</span>
            <span>{t(copy.work.concept, lang)}</span>
            <span className="num">{p.year}</span>
          </div>
        </div>
      </section>

      {/* 2. Introduction */}
      <section className="section">
        <div className="wrap">
          <div className="cs-split">
            <span className="label" data-reveal>
              {step()} — {t(cs.intro, lang)}
            </span>
            <p className="lead" data-reveal>
              {t(p.intro, lang)}
            </p>
          </div>
          <dl className="cs-facts" data-reveal>
            <div>
              <dt>{t(cs.type, lang)}</dt>
              <dd>{t(cs.conceptNote, lang)}</dd>
            </div>
            <div>
              <dt>{t(cs.discipline, lang)}</dt>
              <dd>{t(p.disciplines, lang)}</dd>
            </div>
            <div>
              <dt>{t(cs.status, lang)}</dt>
              <dd>{t(p.status, lang)}</dd>
            </div>
            <div>
              <dt>{t(cs.year, lang)}</dt>
              <dd className="num">{p.year}</dd>
            </div>
          </dl>
        </div>
      </section>

      {/* 3. Concept and objectives */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap cs-split">
          <span className="label" data-reveal>
            {step()} — {t(cs.concept, lang)}
          </span>
          <div>
            <p className="cs-text" data-reveal>
              {t(p.concept, lang)}
            </p>
            <ol className="objectives">
              {p.objectives.map((o, i) => (
                <li key={i} data-reveal>
                  <span className="num">0{i + 1}</span>
                  <span>{t(o, lang)}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* 4. Creative direction */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap cs-split">
          <span className="label" data-reveal>
            {step()} — {t(cs.direction, lang)}
          </span>
          <div>
            <p className="cs-text" data-reveal>
              {t(p.direction, lang)}
            </p>
            <div className="palette" data-reveal>
              {p.theme.palette.map((c) => (
                <div className="swatch" key={c.hex}>
                  <i style={{ background: c.hex }} />
                  <b>{c.name}</b>
                  <span className="num">{c.hex}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Visual development */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cs-split">
            <span className="label" data-reveal>
              {step()} — {t(cs.development, lang)}
            </span>
            <p className="cs-text" data-reveal>
              {t(p.development, lang)}
            </p>
          </div>
          {p.gallery.length > 0 && (
            <div className="gallery">
              {p.gallery.map((g) => (
                <figure key={g.src} data-wide={Boolean(g.wide)} data-clip>
                  <Image src={g.src} alt={t(g.alt, lang)} fill sizes={g.wide ? "100vw" : "(max-width: 760px) 100vw, 50vw"} />
                  <figcaption>{t(g.alt, lang)}</figcaption>
                </figure>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. 3D and animation */}
      {p.motion && p.motion.media.kind !== "placeholder" && (
        <section className="section" style={{ paddingTop: 0 }}>
          <div className="wrap">
            <div className="cs-split">
              <span className="label" data-reveal>
                {step()} — {t(cs.motion, lang)}
              </span>
              <div>
                <p className="cs-text" data-reveal>
                  {t(p.motion.text, lang)}
                </p>
                <dl className="details" data-reveal>
                  {p.motion.details.map((d, i) => (
                    <div key={i}>
                      <dt>{t(d.k, lang)}</dt>
                      <dd>{t(d.v, lang)}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
            {p.motion.media.kind === "video" ? (
              <Film
                src={p.motion.media.src}
                poster={p.motion.media.poster}
                alt={t(p.motion.media.alt, lang)}
                labels={{ play: t(cs.play, lang), pause: t(cs.pause, lang) }}
              />
            ) : (
              <div className="film" data-clip>
                <Image src={p.motion.media.src} alt={t(p.motion.media.alt, lang)} fill sizes="100vw" />
              </div>
            )}
          </div>
        </section>
      )}

      {/* 7. Website presentation: real frames of the published demo */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="cs-split">
            <span className="label" data-reveal>
              {step()} — {t(cs.website, lang)}
            </span>
            <div>
              <p className="cs-text" data-reveal>
                {t(p.website, lang)}
              </p>
              <p className="body" data-reveal style={{ marginTop: 16, fontSize: 15 }}>
                {t(cs.frames, lang)}
              </p>
            </div>
          </div>
          <div className="site-frames" data-count={p.site.length}>
            {p.site.map((f) => (
              <figure className="browser" key={f.src} data-reveal>
                <div className="browser-bar" aria-hidden="true">
                  <i>
                    <b />
                  </i>
                  <span>{p.demo ? new URL(p.demo).host : ""}</span>
                </div>
                <div className="browser-shot">
                  <Image src={f.src} alt={t(f.caption, lang)} fill sizes="(max-width: 760px) 100vw, 60vw" />
                </div>
                <figcaption>{t(f.caption, lang)}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Demo link and project notes */}
      <section className="section" style={{ paddingTop: 0 }}>
        <div className="wrap">
          <div className="website-box" data-reveal>
            <div style={{ display: "grid", gap: 10, maxWidth: "60ch" }}>
              <span className="label">{t(cs.notes, lang)}</span>
              <p className="body" style={{ fontSize: 17 }}>
                {t(p.credits, lang)}
              </p>
            </div>
            {p.demo && (
              <a className="btn btn-primary" href={p.demo} target="_blank" rel="noopener noreferrer">
                {t(cs.demo, lang)}
                <ArrowUpRight />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* 9. Next project */}
      <TransitionLink href={`/${lang}/work/${next.slug}`} title={next.title} className="next" data-cursor={t(copy.work.view, lang)}>
        {nextImage && (
          <div className="next-media" aria-hidden="true">
            <Image src={nextImage} alt="" fill sizes="100vw" />
          </div>
        )}
        <div className="wrap">
          <span className="label">{t(cs.next, lang)}</span>
          <span className="display">{next.title}</span>
          <span className="text-link" style={{ width: "fit-content" }}>
            {t(next.category, lang)}
            <Arrow />
          </span>
        </div>
      </TransitionLink>
    </main>
  );
}

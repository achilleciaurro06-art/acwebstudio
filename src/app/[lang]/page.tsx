import Image from "next/image";
import { notFound } from "next/navigation";
import VoidScene from "@/components/void/VoidScene";
import Words from "@/components/Words";
import Monitor from "@/components/Monitor";
import ContactForm from "@/components/ContactForm";
import { TransitionLink } from "@/components/motion/Transition";
import { Arrow, ArrowUpRight } from "@/components/Icons";
import { area, contact, copy } from "@/content/site";
import { projects } from "@/content/projects";
import { hasLocale, t } from "@/lib/i18n";

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const c = copy;

  return (
    <main id="main" className="home">
      <VoidScene />

      {/* Hero: one huge, wide word in the middle of the scene (as in the Ponente demo),
          the real headline bottom-left, and a scroll bar at the foot. */}
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-mark" aria-hidden="true" data-intro-fade>
          <div data-mark>
            <span>AC WEB</span> <span>STUDIO</span>
          </div>
        </div>
        <div className="wrap hero-tag" data-intro-fade>
          <span>{t(c.hero.label, lang)}</span>
          <span>{t(c.hero.tag, lang)}</span>
        </div>
        <div className="wrap hero-bottom">
          <Words
            as="h1"
            id="hero-title"
            text={t(c.hero.title, lang)}
            className="hero-cap"
            accentFrom={lang === "it" ? 3 : 4}
            intro
          />
          <div className="hero-side" data-intro-fade>
            <p>{t(c.hero.text, lang)}</p>
            <div className="hero-ctas">
              <a className="btn btn-primary" href="#work">
                {t(c.hero.primary, lang)}
                <Arrow />
              </a>
              <a className="btn btn-ghost" href="#contact">
                {t(c.hero.secondary, lang)}
              </a>
            </div>
          </div>
          <div className="hero-hud" data-intro-fade>
            <span className="hero-hint">{t(c.hero.scroll, lang)}</span>
            <div className="hero-bar" aria-hidden="true">
              <i data-hero-bar />
            </div>
            <ul aria-label={lang === "it" ? "Zone servite" : "Areas served"}>
              {area.map((a) => (
                <li key={a}>{a}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Selected work */}
      <section id="work" className="section work" aria-labelledby="work-title">
        <div className="wrap">
          <div className="head">
            <span className="label" data-reveal>
              {t(c.work.label, lang)}
            </span>
            <Words id="work-title" text={t(c.work.title, lang)} className="h2" />
            <p className="body lead-scrub" data-scrub>
              {t(c.work.text, lang)}
            </p>
          </div>
          <div className="work-list">
            {projects.map((p) => {
              const href = `/${lang}/work/${p.slug}`;
              return (
                <article className="project" key={p.slug}>
                  <TransitionLink
                    href={href}
                    title={p.title}
                    className="project-media"
                    data-clip
                    data-parallax
                    data-cursor={t(c.work.view, lang)}
                    aria-label={`${p.title} — ${t(c.work.view, lang)}`}
                  >
                    <span className="project-tag">{t(c.work.concept, lang)}</span>
                    {p.cover.kind === "image" && (
                      <Image className="stage-bg" src={p.cover.src} alt="" fill sizes="40vw" aria-hidden="true" />
                    )}
                    <div className="frame">
                      <Monitor
                        src={p.site[0].src}
                        alt={t(p.site[0].caption, lang)}
                        host={p.demo ? new URL(p.demo).host : undefined}
                        sizes="(max-width: 900px) 90vw, 56vw"
                      />
                    </div>
                  </TransitionLink>
                  <div className="project-info">
                    <div className="project-head" data-reveal>
                      <span className="project-index num" aria-hidden="true">
                        {p.index}
                      </span>
                      <h3 className="project-title" data-drift={Number(p.index) % 2 ? 1 : -1}>{p.title}</h3>
                    </div>
                    <div className="project-side" data-reveal data-delay={0.1}>
                      <div className="project-meta">
                        <span>{t(p.category, lang)}</span>
                        <span className="num">{p.year}</span>
                      </div>
                      <p className="body">{t(p.summary, lang)}</p>
                      <TransitionLink href={href} title={p.title} className="text-link">
                        {t(c.work.view, lang)}
                        <Arrow />
                      </TransitionLink>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section" aria-labelledby="services-title">
        <div className="wrap">
          <div className="head">
            <span className="label" data-reveal>
              {t(c.services.label, lang)}
            </span>
            <Words id="services-title" text={t(c.services.title, lang)} className="h2" />
          </div>
          <div className="services">
            {c.services.items.map((s, i) => (
              <div className="service" key={i} data-reveal>
                <span className="num">0{i + 1}</span>
                <h3>{t(s.title, lang)}</h3>
                <p className="body">{t(s.text, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="section" aria-labelledby="process-title">
        <div className="wrap">
          <div className="head">
            <span className="label" data-reveal>
              {t(c.process.label, lang)}
            </span>
            <Words id="process-title" text={t(c.process.title, lang)} className="h2" />
          </div>
          <ol className="timeline" data-progress>
            {c.process.steps.map((s, i) => (
              <li className="step" key={i} data-reveal data-delay={i * 0.08}>
                <span className="num" aria-hidden="true">
                  0{i + 1}
                </span>
                <h3>{t(s.title, lang)}</h3>
                <p>{t(s.text, lang)}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* About */}
      <section id="about" className="section" aria-labelledby="about-title">
        <div className="wrap about-grid">
          <div>
            <span className="label" data-reveal>
              {t(c.about.label, lang)}
            </span>
            <div style={{ height: 32 }} />
            <Words id="about-title" text={t(c.about.title, lang)} className="h2" />
          </div>
          <div className="about-body" data-reveal>
            {c.about.body.map((p, i) => (
              <p key={i} data-scrub>{t(p, lang)}</p>
            ))}
            <dl className="points">
              {c.about.points.map((p, i) => (
                <div key={i}>
                  <dt>{t(p.k, lang)}</dt>
                  <dd>{t(p.v, lang)}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="section contact" aria-labelledby="contact-title">
        <div className="contact-glow" aria-hidden="true" />
        <div className="wrap contact-grid">
          <div>
            <span className="label" data-reveal>
              {t(c.contact.label, lang)}
            </span>
            <div style={{ height: 32 }} />
            <Words id="contact-title" text={t(c.contact.title, lang)} className="display" />
            <p className="lead" style={{ marginTop: 32 }} data-scrub>
              {t(c.contact.text, lang)}
            </p>
            <div className="direct" data-reveal>
              <span className="label" style={{ marginBottom: 8 }}>
                {t(c.contact.direct, lang)}
              </span>
              <a href={`mailto:${contact.email}`}>
                <span>Email</span>
                {contact.email}
              </a>
              <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                <span>Instagram</span>
                {contact.instagramHandle}
                <ArrowUpRight />
              </a>
              <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
                <span>WhatsApp</span>
                {contact.whatsappLabel}
                <ArrowUpRight />
              </a>
            </div>
            </div>
          <ContactForm
            lang={lang}
            email={contact.email}
            labels={{
              name: t(c.contact.name, lang),
              company: t(c.contact.company, lang),
              email: t(c.contact.email, lang),
              message: t(c.contact.message, lang),
              optional: t(c.contact.optional, lang),
              send: t(c.contact.send, lang),
              sending: t(c.contact.sending, lang),
              success: t(c.contact.success, lang),
              error: t(c.contact.error, lang),
              privacy: t(c.contact.privacy, lang),
              errors: {
                name: t(c.contact.errors.name, lang),
                email: t(c.contact.errors.email, lang),
                message: t(c.contact.errors.message, lang),
              },
            }}
          />
        </div>
      </section>
    </main>
  );
}

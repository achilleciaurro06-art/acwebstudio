import { contact, copy } from "@/content/site";
import { t, type Locale } from "@/lib/i18n";
import { Mark } from "./Icons";

export default function Footer({ lang }: { lang: Locale }) {
  return (
    <footer className="footer">
      <div className="wrap">
        <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
          <Mark className="brand-mark" />
          <span>
            © {new Date().getFullYear()} AC Web Studio. {t(copy.footer.rights, lang)}
          </span>
        </span>
        <nav aria-label="Footer">
          <a href={`mailto:${contact.email}`}>Email</a>
          <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
            Instagram
          </a>
          <a href={contact.whatsapp} target="_blank" rel="noopener noreferrer">
            WhatsApp
          </a>
          <a href="#main">{t(copy.footer.top, lang)}</a>
        </nav>
      </div>
    </footer>
  );
}

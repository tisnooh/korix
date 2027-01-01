import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Brand } from "@/components/Brand";
import { ConsentPreferences } from "@/components/ConsentPreferences";
import { services } from "@/lib/services";
import { navigation, siteConfig, whatsappUrl } from "@/lib/site-config";

export function Footer({ year }: { year: number }) {
  return (
    <footer className="site-footer">
      <div className="container footer-signature">
        <Brand variant="footer" />
        <p>Conception et développement<br />de sites internet sur mesure.</p>
      </div>
      <div className="container footer-grid">
        <div>
          <h2>Navigation</h2>
          <ul>{navigation.map((item) => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Services</h2>
          <ul>{services.map((service) => <li key={service.slug}><Link href={`/services/${service.slug}`}>{service.shortTitle}</Link></li>)}</ul>
        </div>
        <div>
          <h2>Contact</h2>
          <ul>
            <li><Link href="/contact">Formulaire de projet <ArrowUpRight aria-hidden="true" size={14} /></Link></li>
            {siteConfig.publicEmail ? <li><a href={`mailto:${siteConfig.publicEmail}`}>{siteConfig.publicEmail}</a></li> : null}
            {siteConfig.phone ? <li><a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}>{siteConfig.phone}</a></li> : null}
            <li><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp <ArrowUpRight aria-hidden="true" size={14} /></a></li>
            {siteConfig.socials.map((social) => (
              <li key={social.label}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.label === "Instagram" ? "Instagram de KORIX" : `${social.label} de KORIX`}
                >
                  {social.label} <ArrowUpRight aria-hidden="true" size={14} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {year} KORIX</span>
        <Link href="/mentions-legales">Mentions légales</Link>
        <Link href="/politique-confidentialite">Politique de confidentialité</Link>
        <ConsentPreferences />
        <Link href="/#top">Retour en haut ↑</Link>
      </div>
    </footer>
  );
}

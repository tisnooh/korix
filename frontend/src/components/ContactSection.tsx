import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ContactHorizon } from "@/components/ContactHorizon";
import { siteConfig, whatsappUrl } from "@/lib/site-config";

export function ContactOutro() {
  return (
    <section className="contact-section studio-contact-outro" id="contact" aria-labelledby="contact-title">
      <ContactHorizon />
      <div className="container">
        <h2 id="contact-title">Quel site avez-vous en tête&nbsp;?</h2>
        <p>Un nouveau projet, une boutique à ouvrir ou un site à remettre à niveau. Racontez-nous ce que vous voulez faire.</p>
        <Link className="button button--primary" href="/contact" data-track="cta_contact_outro">
          Présenter votre projet <ArrowUpRight aria-hidden="true" size={20} />
        </Link>
      </div>
    </section>
  );
}

export function ContactSection() {
  return (
    <section className="contact-section contact-section--standalone studio-contact-page" id="contact" aria-labelledby="contact-title">
      <div className="contact-planet" aria-hidden="true" />
      <div className="container contact-layout">
        <div className="contact-copy">
          <h1 id="contact-title">Parlons de votre projet.</h1>
          <p>
            Dites-nous ce que vous faites, ce que vous attendez de votre site et quand vous en aurez besoin. Ces éléments serviront à préparer un premier échange et un devis gratuit.
          </p>
          <div className="contact-direct" aria-label="Coordonnées directes">
            <a href={`mailto:${siteConfig.publicEmail}`}><Mail aria-hidden="true" /> {siteConfig.publicEmail}</a>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}><Phone aria-hidden="true" /> {siteConfig.phone}</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /> Écrire sur WhatsApp</a>
          </div>
        </div>
        <div>
          <noscript>
            <p className="studio-contact-fallback">Le formulaire nécessite JavaScript. Vous pouvez nous écrire à <a href={`mailto:${siteConfig.publicEmail}`}>{siteConfig.publicEmail}</a>.</p>
            <style>{".studio-contact-page .contact-form { display: none; }"}</style>
          </noscript>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}

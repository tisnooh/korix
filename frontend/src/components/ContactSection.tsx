import Link from "next/link";
import { ArrowUpRight, Mail, MessageCircle, Phone } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";
import { ContactHorizon } from "@/components/ContactHorizon";
import { siteConfig, whatsappUrl } from "@/lib/site-config";
import styles from "./ContactSection.module.css";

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
    <section className={`contact-section contact-section--standalone studio-contact-page ${styles.page}`} id="contact" aria-labelledby="contact-title">
      <div className="contact-planet" aria-hidden="true" />
      <div className={`container contact-layout ${styles.layout}`}>
        <div className="contact-copy">
          <h1 id="contact-title">Parlons de votre projet.</h1>
          <p>Décrivez le site que vous avez en tête. Ces éléments nous aident à préparer un premier échange et un devis gratuit.</p>
          <a className={styles.directJump} href="#coordonnees">Coordonnées directes</a>
        </div>

        <div className={styles.form} id="formulaire">
          <noscript>
            <p className="studio-contact-fallback">Le formulaire nécessite JavaScript. Vous pouvez nous écrire à <a href={`mailto:${siteConfig.publicEmail}`}>{siteConfig.publicEmail}</a>.</p>
            <style>{".studio-contact-page .contact-form { display: none; }"}</style>
          </noscript>
          <ContactForm deliveryEnabled={process.env.CONTACT_API_ENABLED === "true"} />
        </div>

        <div className={styles.direct} id="coordonnees" tabIndex={-1}>
          <h2>Nous joindre directement</h2>
          <div className="contact-direct">
            <a href={`mailto:${siteConfig.publicEmail}`}><Mail aria-hidden="true" /> {siteConfig.publicEmail}</a>
            <a href={`tel:${siteConfig.phone.replace(/\s/g, "")}`}><Phone aria-hidden="true" /> {siteConfig.phone}</a>
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer"><MessageCircle aria-hidden="true" /> Écrire sur WhatsApp</a>
          </div>
        </div>
      </div>
    </section>
  );
}

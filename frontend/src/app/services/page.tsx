import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/services";

export const metadata: Metadata = {
  title: "Services de création de sites internet",
  description: "Sites vitrines, e-commerce, landing pages et refontes conçus par KORIX selon les besoins réels de votre activité.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <div className="content-page studio-page services-page">
      <header className="container studio-services-intro">
        <h1>Quel site pour votre activité&nbsp;?</h1>
        <p className="content-lead">Présenter votre métier, vendre en ligne, lancer une offre ou reprendre un site qui a vieilli. Retrouvez le format qui répond à votre besoin.</p>
      </header>

      <section className="container content-section" aria-labelledby="service-list-title">
        <h2 className="sr-only" id="service-list-title">Les quatre formats</h2>
        <div className="studio-service-catalog">
          {services.map((service) => (
            <Link className="studio-service-entry" href={`/services/${service.slug}`} key={service.slug}>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <ArrowRight aria-hidden="true" size={26} />
            </Link>
          ))}
        </div>
      </section>

      <section className="container case-cta content-cta">
        <div>
          <h2>Vous ne savez pas encore quel format choisir&nbsp;?</h2>
          <p>Présentez votre activité et ce que vous voulez obtenir du site. Nous vous aiderons à définir le périmètre utile.</p>
        </div>
        <Link className="button button--primary" href="/contact">Échanger sur votre besoin <ArrowRight aria-hidden="true" size={18} /></Link>
      </section>
    </div>
  );
}

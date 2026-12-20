import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionIntro } from "@/components/SectionIntro";
import { services } from "@/lib/services";

export function Services() {
  return (
    <section className="section section--border" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-heading-row">
          <SectionIntro
            id="services-title"
            eyebrow="Nos expertises"
            title="Le bon site pour votre objectif."
            text="Nous définissons le format et les fonctionnalités utiles selon votre activité, vos contenus et la façon dont vos clients vous trouvent."
          />
          <Link className="text-link" href="/services" data-track="cta_services">
            Découvrir tous les services <ArrowRight aria-hidden="true" size={18} />
          </Link>
        </div>
        <div className="services-list">
          {services.map((service, index) => (
            <Link className="service-row" href={`/services/${service.slug}`} key={service.slug}>
              <span className="service-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <ArrowRight className="service-arrow" aria-hidden="true" size={19} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

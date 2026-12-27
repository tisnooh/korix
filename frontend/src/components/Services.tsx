import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";

export function Services() {
  return (
    <section className="studio-services" id="services" aria-labelledby="services-title">
      <div className="container studio-services-layout">
        <div>
          <h2 id="services-title">Quel site vous faut-il&nbsp;?</h2>
          <p>Un projet commence par ce que vos visiteurs doivent pouvoir faire. Nous concevons le site autour de cet usage.</p>
          <Link className="studio-index-link" href="/services">Toutes les prestations <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </div>
        <div className="services-list">
          {services.map((service) => (
            <Link className="service-row" key={service.slug} href={`/services/${service.slug}`}>
              <h3>{service.title}</h3>
              <p>{service.summary}</p>
              <ArrowUpRight aria-hidden="true" size={22} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

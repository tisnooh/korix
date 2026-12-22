import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

const serviceExamples: Record<string, { href: string; label: string }> = {
  "site-vitrine-sur-mesure": { href: "/demo/aurora", label: "Aurora · de la découverte du restaurant à sa carte" },
  "site-e-commerce": { href: "/demo/nocturne/biens", label: "Nocturne · exemple de catalogue à filtrer" },
  "landing-page": { href: "/demo/dentala", label: "Dentala · de la première visite à la prise de rendez-vous" },
  "refonte-strategique": { href: "/realisations/beaute-aurora-luminance", label: "Aurora Luminance · les choix derrière la présentation des soins" },
};

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();
  const example = serviceExamples[service.slug];

  return (
    <article className="content-page studio-page service-page">
      <header className="container studio-service-intro">
        <Link className="back-link" href="/services"><ArrowLeft aria-hidden="true" size={17} /> Tous les services</Link>
        <h1>{service.title}</h1>
        <div>
          <p className="content-lead">{service.lead}</p>
          <Link className="button button--primary" href="/contact">Parler de ce projet <ArrowRight aria-hidden="true" size={18} /></Link>
        </div>
      </header>

      <div className="container service-detail-grid">
        <section>
          <h2>Pour qui</h2>
          <ul className="bullet-list">
            {service.audience.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section>
          <h2>Notre approche</h2>
          <ul className="bullet-list">
            {service.approach.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
        <section>
          <h2>À la livraison</h2>
          <ul className="bullet-list">
            {service.deliverables.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      </div>

      {example && (
        <section className="container studio-service-example" aria-labelledby="service-example-title">
          <h2 id="service-example-title">Un parcours à explorer</h2>
          <Link className="studio-index-link" href={example.href}>{example.label} <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </section>
      )}

      <section className="container case-cta content-cta">
        <div>
          <h2>Qu’attendez-vous de ce site&nbsp;?</h2>
        </div>
        <Link className="button button--primary" href="/contact">Présenter votre projet <ArrowRight aria-hidden="true" size={18} /></Link>
      </section>
    </article>
  );
}

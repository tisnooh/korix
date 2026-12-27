import Image from "next/image";
import { projects } from "@/lib/projects";
import { getProjectDemo } from "@/lib/demos";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getService, services } from "@/lib/services";

type Props = { params: Promise<{ slug: string }> };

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
  const examples = projects.filter(project => project.service === slug);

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

      <section className="container service-samples" aria-labelledby="service-example-title">
        <h2 id="service-example-title">Projets fictifs à explorer</h2>
        <div>
          {examples.map(project => (
            <article key={project.slug}>
              <Link href={`/demo/${getProjectDemo(project.slug)!.site}`}>
                <Image src={project.image} alt={project.alt} width={1408} height={768} sizes="(max-width: 760px) 90vw, 35vw" />
                <h3>{project.title} <ArrowUpRight aria-hidden="true" size={20} /></h3>
              </Link>
              <p>{project.summary}</p>
              <Link className="text-link" href={`/realisations/${project.slug}`}>
                {project.service === "refonte-strategique" ? "Comparer avant et après" : "Voir le concept"}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section className="container case-cta content-cta">
        <div>
          <h2>Qu’attendez-vous de ce site&nbsp;?</h2>
        </div>
        <Link className="button button--primary" href="/contact">Présenter votre projet <ArrowRight aria-hidden="true" size={18} /></Link>
      </section>
    </article>
  );
}

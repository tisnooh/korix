import Image from "next/image";
import { projects, type Format } from "@/lib/projects";
import { getProjectDemo } from "@/lib/demos";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { getService, services } from "@/lib/services";
import styles from "../../DetailProof.module.css";
import { ServiceIntro } from "./ServiceIntro";

const exampleHeadings: Record<Format, string> = {
  "site-vitrine-sur-mesure": "Trois métiers à découvrir",
  "site-e-commerce": "Trois catalogues à essayer",
  "landing-page": "Deux façons de faire essayer un produit",
  "refonte-strategique": "Deux sites avant et après",
};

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
  const isCampaign = slug === "landing-page";

  return (
    <article className="content-page studio-page service-page">
      <ServiceIntro service={service} />

      <section className={`container service-samples ${styles.samples}${isCampaign ? " " + styles.campaignSamples : ""}`} aria-labelledby="service-example-title">
        <h2 className={isCampaign ? "sr-only" : undefined} id="service-example-title">{exampleHeadings[service.slug]}</h2>
        <p className={styles.sampleNote}>Démonstrations fictives, accessibles en ligne.</p>
        <div>
          {examples.map((project) => {
            const demo = getProjectDemo(project.slug)!;
            const campaignAction = isCampaign ? project.visit : undefined;
            const preview = project.slug === "pistonelle" ? undefined : project.detailPreview;
            return (
              <article key={project.slug}>
                <Link className={styles.sampleLink} href={`/demo/${demo.site}${campaignAction?.path ?? ""}`}>
                  {project.initialImage && project.slug !== "ansebrune" ? (
                    <div className={styles.versions}>
                      <figure>
                        <Image src={project.initialImage} alt={`Capture de la version initiale fictive de ${project.title}`} width={1408} height={768} sizes="(max-width: 760px) 45vw, 23vw" />
                        <figcaption>Avant</figcaption>
                      </figure>
                      <figure>
                        <Image src={project.image} alt={project.alt} width={1408} height={768} sizes="(max-width: 760px) 45vw, 23vw" />
                        <figcaption>Après</figcaption>
                      </figure>
                    </div>
                  ) : <Image src={preview?.image ?? project.image} alt={preview?.alt ?? project.alt} width={1408} height={768} sizes="(max-width: 760px) 90vw, 46vw" />}
                  <h3>{project.title} <ArrowUpRight aria-hidden="true" size={20} /></h3>
                  {campaignAction && <span className={styles.campaignAction}>{campaignAction.label}</span>}
                </Link>
                <p>{project.summary}</p>
                <Link className="text-link" href={`/realisations/${project.slug}`}>
                  {project.initialImage ? "Comparer avant et après" : "Voir le concept"}
                  <span className="sr-only"> · {project.title}</span>
                </Link>
              </article>
            );
          })}
        </div>
      </section>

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

      <section className="container case-cta content-cta">
        <div>
          <h2>Qu’attendez-vous de ce site&nbsp;?</h2>
        </div>
        <Link className="button button--primary" href="/contact">Présenter votre projet <ArrowRight aria-hidden="true" size={18} /></Link>
      </section>
    </article>
  );
}

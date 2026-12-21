import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { getProjectDemo } from "@/lib/demos";

export const metadata: Metadata = {
  title: "Réalisations et concepts de sites internet",
  description: "Découvrez les concepts KORIX conçus pour illustrer notre approche du design, des contenus et des parcours web.",
  alternates: { canonical: "/realisations" },
};

export default function ProjectsPage() {
  return (
    <div className="content-page studio-page projects-page">
      <header className="container studio-projects-intro">
        <h1>Des sites à explorer</h1>
        <p className="content-lead">
          Réserver une table, choisir un soin, trouver un bien ou prendre rendez-vous. Quatre démonstrations fictives pour essayer ces parcours.
        </p>
      </header>

      <section className="container content-section" aria-labelledby="project-list-title">
        <h2 className="sr-only" id="project-list-title">Liste des concepts KORIX</h2>
        <div className="project-route-grid">
          {projects.map((project, index) => {
            const demo = getProjectDemo(project.slug);
            return (
              <article className="project-route-card" key={project.slug}>
                <Link className="project-route-media" href={`/realisations/${project.slug}`} aria-label={`Découvrir le concept ${project.title}`}>
                  <Image
                    src={project.image}
                    alt={project.alt}
                    width={1408}
                    height={768}
                    priority={index === 0}
                    sizes={index === 0 ? "(max-width: 900px) 94vw, 66vw" : "(max-width: 720px) 94vw, 47vw"}
                  />
                </Link>
                <div className="project-route-copy">
                  <p className="studio-project-meta"><span>{project.sector}</span><span>Concept fictif</span></p>
                  <h3>{project.title}</h3>
                  <p>{project.summary}</p>
                  <div className="studio-project-links">
                    {demo && <Link className="text-link" href={`/demo/${demo.site}`}>Visiter le site <ArrowUpRight aria-hidden="true" size={17} /></Link>}
                    <Link className="text-link" href={`/realisations/${project.slug}`}>Voir le concept <ArrowUpRight aria-hidden="true" size={17} /></Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container case-cta content-cta">
        <div>
          <h2>Quel site aimeriez-vous montrer à vos clients&nbsp;?</h2>
        </div>
        <Link className="button button--primary" href="/contact">Présenter votre projet <ArrowRight aria-hidden="true" size={18} /></Link>
      </section>
    </div>
  );
}

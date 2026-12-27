import type { Metadata } from "next";
import { ProjectIndex } from "@/components/ProjectIndex";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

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
          Dix projets fictifs à essayer. Passez une commande test, réorganisez un atelier ou comparez un site avant et après sa refonte.
        </p>
      </header>

      <section className="container content-section" aria-labelledby="project-list-title">
        <h2 className="sr-only" id="project-list-title">Liste des concepts KORIX</h2>
        <ProjectIndex />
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

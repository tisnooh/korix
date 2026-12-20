import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "À propos de KORIX",
  description: "Découvrez l’approche de KORIX pour concevoir des sites internet clairs, soignés et adaptés aux entreprises.",
  alternates: { canonical: "/a-propos" },
};

const principles = [
  {
    title: "Comprendre avant de dessiner",
    text: "Le projet commence par votre activité, vos clients et vos priorités. Le design vient ensuite pour rendre ce message plus clair.",
  },
  {
    title: "Faire des choix utiles",
    text: "Chaque page, fonctionnalité et animation doit avoir une raison d’être. Nous évitons d’ajouter de la complexité qui ne sert ni votre équipe ni vos visiteurs.",
  },
  {
    title: "Livrer un site qui vous appartient",
    text: "Les accès et les éléments du projet vous sont transmis. Vous savez ce qui a été réalisé et sur quelles bases votre site fonctionne.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="content-page studio-page about-page">
      <header className="container content-hero">
        <p className="studio-label">À propos de KORIX</p>
        <h1>Votre métier guide nos choix de design.</h1>
        <p className="content-lead">
          Avant la première maquette, nous cherchons à comprendre ce que vos clients viennent chercher et ce dont ils ont besoin pour prendre une décision.
        </p>
        <Link className="button button--primary" href="/contact">Nous parler de votre activité <ArrowRight aria-hidden="true" size={18} /></Link>
      </header>

      <section className="container content-section" aria-labelledby="principles-title">
        <div className="content-section-heading">
          <h2 id="principles-title">Du premier échange à la livraison</h2>
        </div>
        <ol className="studio-method">
          {principles.map((principle) => (
            <li key={principle.title}>
              <h3>{principle.title}</h3>
              <p>{principle.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="container about-commitment">
        <div>
          <h2>Ce que vous pouvez attendre du projet</h2>
        </div>
        <ul className="bullet-list">
          <li>Des contenus et des parcours pensés pour vos visiteurs.</li>
          <li>Un affichage contrôlé sur ordinateur, tablette et mobile.</li>
          <li>Des bases propres pour l’accessibilité, le référencement et la vitesse.</li>
          <li>Des décisions de conception expliquées.</li>
        </ul>
      </section>

      <section className="container case-cta content-cta">
        <div>
          <h2>Parlez-nous de votre activité et de ce qui doit changer.</h2>
        </div>
        <Link className="button button--primary" href="/contact">Démarrer la discussion <ArrowRight aria-hidden="true" size={18} /></Link>
      </section>
    </div>
  );
}

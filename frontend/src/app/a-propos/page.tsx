import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import previews from "@/lib/previews.json";
import styles from "./about.module.css";

export const metadata: Metadata = {
  title: "À propos de KORIX",
  description: "Découvrez l’approche de KORIX pour concevoir des sites internet clairs, soignés et adaptés aux entreprises.",
  alternates: { canonical: "/a-propos" },
};

const principles = [
  {
    title: "Cadrer les usages",
    text: "On repère ce que vos clients cherchent, les questions qu’ils posent et les actions qu’ils doivent pouvoir faire sur le site.",
  },
  {
    title: "Concevoir et tester",
    text: "On organise les contenus, puis on teste les parcours sur téléphone, tablette et ordinateur. L’accessibilité, le référencement et la vitesse entrent dans ces vérifications.",
  },
  {
    title: "Vous remettre le site",
    text: "Vous récupérez les accès et les éléments du projet, avec une explication des choix faits en cours de route.",
  },
] as const;

export default function AboutPage() {
  return (
    <div className="content-page studio-page about-page">
      <header className={`container ${styles.intro}`}>
        <h1>Votre métier guide le design.</h1>
        <p className="content-lead">Ce que vos visiteurs doivent pouvoir faire nous aide à décider quelles pages, quels contenus et quelles interactions construire.</p>
      </header>

      <div className={`container ${styles.work}`}>
        <section aria-labelledby="principles-title">
          <h2 id="principles-title">Du premier échange à la livraison</h2>
          <ol className="studio-method">
            {principles.map((principle) => (
              <li key={principle.title}>
                <h3>{principle.title}</h3>
                <p>{principle.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <figure className={styles.example}>
          <Image
            src={previews.dentala}
            alt="Page d’accueil de Dentala, avec accès aux soins et à la demande de rendez-vous"
            width={1408}
            height={768}
            sizes="(max-width: 760px) 90vw, 46vw"
          />
          <figcaption>
            <p className={styles.exampleName}>Dentala <span>Site de démonstration</span></p>
            <p>Pour ce cabinet fictif, nous avons conçu un parcours qui explique le déroulement d’une première visite avant la prise de rendez-vous.</p>
            <Link href="/demo/dentala/cabinet#first-visit-title">Suivre la première visite <ArrowUpRight aria-hidden="true" size={18} /></Link>
          </figcaption>
        </figure>
      </div>

      <section className="container case-cta content-cta">
        <h2>Parlez-nous de votre activité et de ce qui doit changer.</h2>
        <Link className="button button--primary" href="/contact">Démarrer la discussion <ArrowRight aria-hidden="true" size={18} /></Link>
      </section>
    </div>
  );
}

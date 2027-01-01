import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { getProject, type Format } from "@/lib/projects";
import type { Service } from "@/lib/services";
import styles from "./service-intro.module.css";

const pistonelle = getProject("pistonelle")!;
const anseBrune = getProject("ansebrune")!;

function IntroProof({ slug }: { slug: Format }) {
  switch (slug) {
    case "site-vitrine-sur-mesure":
      return (
        <Link className={styles.vitrine} href="/demo/dentala/cabinet#first-visit-title">
          <Image
            src="/assets/previews/dentala-premiere-visite-cabinet.webp"
            alt="Étapes de la première visite dans le cabinet fictif Dentala"
            width={1120}
            height={638}
            sizes="(max-width: 760px) 90vw, 55vw"
            loading="eager"
          />
          <span className={styles.vitrineLabel}>
            <span><small>Dentala · Démo fictive</small><strong>Suivre une première visite</strong></span>
            <ArrowUpRight aria-hidden="true" size={21} />
          </span>
        </Link>
      );

    case "site-e-commerce":
      return (
        <div className={styles.shop}>
          <div className={styles.shopGuide}>
            <h2>Du catalogue au panier</h2>
            <p>Trois actions à tester dans nos boutiques fictives.</p>
            <ol>
              <li><Link href="/demo/pistonelle#pieces">Filtrer les pièces <ArrowUpRight aria-hidden="true" size={16} /></Link></li>
              <li><Link href="/demo/tramevive#essayage">Choisir une taille <ArrowUpRight aria-hidden="true" size={16} /></Link></li>
              <li><Link href="/demo/brumeor#coffret">Composer un coffret <ArrowUpRight aria-hidden="true" size={16} /></Link></li>
            </ol>
          </div>
          <Image
            src={pistonelle.detailPreview!.image}
            alt={pistonelle.detailPreview!.alt}
            width={1408}
            height={768}
            sizes="(max-width: 760px) 90vw, 53vw"
            loading="eager"
          />
        </div>
      );

    case "refonte-strategique":
      return (
        <div className={styles.redesign}>
          <div className={styles.redesignScreens}>
            <Link href="/demo/ansebrune/avant">
              <span>Avant <ArrowUpRight aria-hidden="true" size={16} /></span>
              <Image src={anseBrune.initialImage!} alt="Accueil initial de l’hôtel fictif Anse Brune" width={1408} height={768} sizes="(max-width: 760px) 44vw, 29vw" loading="eager" />
            </Link>
            <Link href="/demo/ansebrune">
              <span>Après <ArrowUpRight aria-hidden="true" size={16} /></span>
              <Image src={anseBrune.image} alt="Accueil repensé de l’hôtel fictif Anse Brune" width={1408} height={768} sizes="(max-width: 760px) 44vw, 29vw" loading="eager" />
            </Link>
          </div>
          <Link className={styles.redesignLink} href="/realisations/ansebrune">Comparer Anse Brune, hôtel fictif <ArrowUpRight aria-hidden="true" size={18} /></Link>
        </div>
      );

    default:
      return null;
  }
}

const layouts: Record<Format, string> = {
  "site-vitrine-sur-mesure": styles.vitrineIntro,
  "site-e-commerce": styles.shopIntro,
  "landing-page": styles.campaignIntro,
  "refonte-strategique": styles.redesignIntro,
};

export function ServiceIntro({ service }: { service: Service }) {
  const { slug } = service;
  return (
    <header className={`container ${styles.intro} ${layouts[slug]}`}>
      <Link className={`back-link ${styles.back}`} href="/services"><ArrowLeft aria-hidden="true" size={17} /> Tous les services</Link>
      <h1>{service.title}</h1>
      <div className={styles.deck}>
        <p className="content-lead">{service.lead}</p>
        <Link className="button button--primary" href="/contact">{service.introAction} <ArrowRight aria-hidden="true" size={18} /></Link>
      </div>
      <IntroProof slug={slug} />
    </header>
  );
}

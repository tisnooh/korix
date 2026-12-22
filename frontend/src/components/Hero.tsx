import Image from "next/image";
import Link from "next/link";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { getProject } from "@/lib/projects";

export function Hero() {
  const nocturne = getProject("immobilier-nocturne")!;
  const aurora = getProject("restaurant-aurora")!;

  return (
    <section className="hero studio-hero" id="top" aria-labelledby="hero-title">
      <div className="hero-copy">
        <h1 id="hero-title">Des sites qui donnent envie d’entrer.</h1>
        <p>Design et développement de sites internet pour les entreprises et les indépendants. De la première page à la mise en ligne.</p>
        <div className="hero-actions">
          <Link className="button button--primary" href="/contact" data-track="cta_hero_primary">Démarrer un projet <ArrowUpRight aria-hidden="true" size={19} /></Link>
          <Link className="studio-index-link" href="/realisations" data-track="cta_hero_projects">Voir les réalisations <ArrowDownRight aria-hidden="true" size={17} /></Link>
        </div>
      </div>
      <div className="studio-observatory">
        <Image className="hero-background" src="/assets/korix-hero-space-clean.png" alt="" fill sizes="(max-width: 899px) 100vw, 58vw" quality={75} />
        <Image className="hero-planet" src="/assets/korix-hero-planet-transparent.png" alt="" width={1302} height={1208} sizes="(max-width: 899px) 84vw, 44vw" quality={82} priority />
        <div className="studio-orbit" aria-hidden="true" />
        <figure className="studio-views">
          <div className="studio-view-behind" aria-hidden="true">
            <Image src={aurora.image} alt="" width={1408} height={768} sizes="(max-width: 899px) 50vw, 30vw" quality={75} />
          </div>
          <Link className="studio-view-front" href="/demo/nocturne" data-track="cta_hero_demo" aria-label="Visiter Nocturne, site de démonstration">
            <Image src={nocturne.image} alt={nocturne.alt} width={1408} height={768} sizes="(max-width: 899px) 69vw, 39vw" quality={82} priority />
            <span className="studio-view-open" aria-hidden="true">Ouvrir la démo <ArrowUpRight size={17} /></span>
          </Link>
        </figure>
        <div className="studio-scene-caption">
          <span className="studio-scene-name">Nocturne <span className="studio-scene-kind">Site de démonstration</span></span>
          <label className="studio-motion-control">
            <input type="checkbox" />
            Pause des animations
          </label>
        </div>
      </div>
    </section>
  );
}

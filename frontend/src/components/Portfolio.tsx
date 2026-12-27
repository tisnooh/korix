"use client";

import { useCallback, useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects, typeLabels } from "@/lib/projects";
import { getProjectDemo } from "@/lib/demos";

export function Portfolio() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "center", loop: true, skipSnaps: false });
  const [selected, setSelected] = useState(0);

  const updateSelected = useCallback(() => {
    if (emblaApi) setSelected(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", updateSelected);
    emblaApi.on("reInit", updateSelected);
    return () => {
      emblaApi.off("select", updateSelected);
      emblaApi.off("reInit", updateSelected);
    };
  }, [emblaApi, updateSelected]);

  const reduceMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  return (
    <section className="section studio-portfolio portfolio-section" id="realisations" aria-labelledby="portfolio-title">
      <div className="container portfolio-heading">
        <div className="section-intro">
          <h2 id="portfolio-title">Les sites à l’essai.</h2>
          <p>Réservez une table, composez un panier ou essayez un logiciel. Dix sites fictifs, avec des parcours à tester.</p>
        </div>
        <div className="carousel-controls" aria-label="Contrôles du carrousel">
          <button type="button" disabled={!emblaApi} onClick={() => emblaApi?.scrollPrev(reduceMotion())} aria-label="Réalisation précédente" data-testid="portfolio-prev">
            <ArrowLeft aria-hidden="true" />
          </button>
          <button type="button" disabled={!emblaApi} onClick={() => emblaApi?.scrollNext(reduceMotion())} aria-label="Réalisation suivante" data-testid="portfolio-next">
            <ArrowRight aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="portfolio-viewport" ref={emblaRef} data-testid="portfolio-carousel">
        <div className="portfolio-track">
          {projects.map((project, index) => {
            const isSelected = selected === index;
            return (
              <article
                className="project-slide"
                key={project.slug}
                aria-label={`${index + 1} sur ${projects.length}`}
                aria-hidden={!isSelected}
                inert={!isSelected}
              >
                <div className="project-frame">
                  <Image
                    src={project.image}
                    alt={project.alt}
                    fill
                    quality={82}
                    sizes="(max-width: 640px) 87vw, (max-width: 1100px) 75vw, (max-width: 1540px) 70vw, 1080px"
                  />
                </div>
                <div className="project-copy">
                  <div className="project-topline">
                    <span>{project.sector} · {typeLabels[project.service]}</span>
                    <span>Concept fictif</span>
                  </div>
                  <div>
                    <h3>{project.title}</h3>
                    <p>{project.summary}</p>
                  </div>
                  <Link href={`/demo/${getProjectDemo(project.slug)?.site}`} data-track={`project_${project.slug}`}>
                    Visiter le site <ArrowUpRight aria-hidden="true" size={17} />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      <div className="container portfolio-foot">
        <div className="carousel-dots" aria-label="Choisir une réalisation">
          {projects.map((project, index) => (
            <button
              key={project.slug}
              type="button"
              disabled={!emblaApi}
              className={selected === index ? "is-active" : ""}
              aria-label={`Afficher ${project.title}`}
              aria-current={selected === index ? "true" : undefined}
                onClick={() => emblaApi?.scrollTo(index, reduceMotion())}
              >{String(index + 1).padStart(2, "0")}</button>
          ))}
        </div>
        <Link className="text-link" href="/realisations" data-track="cta_portfolio">
          Voir toutes les réalisations <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </section>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/projects";
import { getProjectDemo } from "@/lib/demos";

export function Portfolio() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ align: "center", loop: true, skipSnaps: false });
  const [selected, setSelected] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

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

  useEffect(() => {
    const section = sectionRef.current;
    if (!emblaApi || !section) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let timer: number | undefined;

    const stop = () => {
      if (timer !== undefined) window.clearInterval(timer);
      timer = undefined;
    };

    const start = () => {
      stop();
      if (reducedMotion.matches || document.hidden) return;
      timer = window.setInterval(() => emblaApi.scrollNext(), 5200);
    };

    const handleFocusOut = (event: FocusEvent) => {
      if (!section.contains(event.relatedTarget as Node | null)) start();
    };
    const handleVisibility = () => (document.hidden ? stop() : start());
    const handleMotionPreference = () => (reducedMotion.matches ? stop() : start());

    section.addEventListener("focusin", stop);
    section.addEventListener("focusout", handleFocusOut);
    document.addEventListener("visibilitychange", handleVisibility);
    reducedMotion.addEventListener("change", handleMotionPreference);
    start();

    return () => {
      stop();
      section.removeEventListener("focusin", stop);
      section.removeEventListener("focusout", handleFocusOut);
      document.removeEventListener("visibilitychange", handleVisibility);
      reducedMotion.removeEventListener("change", handleMotionPreference);
    };
  }, [emblaApi]);

  return (
    <section ref={sectionRef} className="section section--border portfolio-section" id="realisations" aria-labelledby="portfolio-title">
      <div className="container portfolio-heading">
        <div className="section-intro">
          <h2 id="portfolio-title">Quatre concepts à explorer.</h2>
          <p>Une carte de restaurant, un cabinet, des annonces immobilières et un institut. Quatre démonstrations fictives conçues par KORIX.</p>
        </div>
        <div className="carousel-controls" aria-label="Contrôles du carrousel">
          <button type="button" disabled={!emblaApi} onClick={() => emblaApi?.scrollPrev()} aria-label="Réalisation précédente" data-testid="portfolio-prev">
            <ArrowLeft aria-hidden="true" />
          </button>
          <button type="button" disabled={!emblaApi} onClick={() => emblaApi?.scrollNext()} aria-label="Réalisation suivante" data-testid="portfolio-next">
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
                    loading={isSelected ? "eager" : "lazy"}
                    quality={82}
                    sizes="(max-width: 380px) 91vw, (max-width: 640px) 88vw, (max-width: 899px) 76vw, (max-width: 1322px) 62vw, 820px"
                  />
                </div>
                <div className="project-copy">
                  <div className="project-topline">
                    <span>{project.sector}</span>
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
              onClick={() => emblaApi?.scrollTo(index)}
            />
          ))}
        </div>
        <Link className="text-link" href="/realisations" data-track="cta_portfolio">
          Voir toutes les réalisations <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </div>
    </section>
  );
}

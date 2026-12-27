"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { projects, formats, typeLabels, type Format } from "@/lib/projects";
import { getProjectDemo } from "@/lib/demos";
import styles from "./ProjectIndex.module.css";

export function ProjectIndex() {
  const [filter, setFilter] = useState<Format | "all">("all");
  const visible = projects.filter(project => filter === "all" || project.service === filter);
  const options = { all: "Tous les projets", ...formats };
  return (
    <>
      <div className={styles.filters} role="group" aria-label="Filtrer par prestation">
        {(Object.keys(options) as (keyof typeof options)[]).map(key => (
          <button key={key} type="button" aria-pressed={key === filter} onClick={() => setFilter(key)}>
            {options[key]}
          </button>
        ))}
        <span role="status">{visible.length} projets</span>
      </div>
        <div className="project-route-grid">
          {visible.map((project, index) => {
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
                  <p className="studio-project-meta"><span>{project.sector}</span><span>{typeLabels[project.service]}</span></p>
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
    </>
  );
}

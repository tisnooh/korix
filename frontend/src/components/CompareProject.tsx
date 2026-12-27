"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import type { Project } from "@/lib/projects";
import styles from "./ProjectIndex.module.css";

export function CompareProject({ project }: { project: Project }) {
  const [before, setBefore] = useState(false);
  return (
    <figure className="container studio-case-figure">
      <div className={styles.filters} role="group" aria-label="Comparer les versions">
        <button type="button" aria-pressed={before} onClick={() => setBefore(true)}>Avant</button>
        <button type="button" aria-pressed={!before} onClick={() => setBefore(false)}>Après</button>
        <Link className="text-link" href={`/demo/${project.slug}${before ? "/avant" : ""}`}>Explorer cette version</Link>
      </div>
      <div className="case-visual">
        <Image src={before && project.initialImage ? project.initialImage : project.image}
          alt={`${project.title} ${before ? "avant" : "après"} la refonte`} width={1408} height={768} priority sizes="95vw" />
      </div>
      <figcaption aria-live="polite">{project.title} · {before ? "Version initiale" : "Refonte"} fictive</figcaption>
    </figure>
  );
}

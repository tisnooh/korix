import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { getProject } from "@/lib/projects";

const steps = [
  ["Cadrer", "Définir l’action que vos visiteurs doivent pouvoir accomplir et les contenus dont ils ont besoin."],
  ["Composer", "Mettre en place les pages, les priorités de lecture et les repères visuels."],
  ["Construire", "Relier les écrans et tester les parcours sur téléphone, tablette et ordinateur."],
  ["Livrer", "Après votre validation, mettre le site en ligne et vous remettre les accès."],
] as const;

export function Process() {
  const nocturne = getProject("immobilier-nocturne")!;

  return (
    <section className="studio-process" id="processus" aria-labelledby="process-title">
      <div className="container studio-process-layout">
        <div className="studio-process-example">
          <h2 id="process-title">De l’idée au site.</h2>
          <Link href="/demo/nocturne/biens" className="studio-process-figure">
            <Image src={nocturne.image} alt={nocturne.alt} width={1408} height={768} sizes="(max-width: 899px) 90vw, 46vw" />
            <span>Dans Nocturne, essayez les filtres de recherche <ArrowUpRight aria-hidden="true" size={19} /></span>
          </Link>
        </div>
        <ol className="studio-process-list">
          {steps.map(([title, detail], index) => (
            <li key={title}>
              <span className="studio-step-number" aria-hidden="true">0{index + 1}</span>
              <div><h3>{title}</h3><p>{detail}</p></div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

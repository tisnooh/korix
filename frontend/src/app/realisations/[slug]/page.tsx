import { CompareProject } from "@/components/CompareProject";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getProject, projects, typeLabels } from "@/lib/projects";
import { getProjectDemo } from "@/lib/demos";
import styles from "../../DetailProof.module.css";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: `${project.title} — Concept de site ${project.sector}`,
    description: project.summary,
    alternates: { canonical: `/realisations/${project.slug}` },
    openGraph: { title: `${project.title} — Concept KORIX`, description: project.summary, images: [project.image] },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const demo = getProjectDemo(project.slug);
  const isRefonte = project.service === "refonte-strategique";
  const preview = project.detailPreview ?? { image: project.image, alt: project.alt, caption: "Page d’accueil" };

  return (
    <article className="case-page studio-page studio-project-detail">
      <header className={`container case-heading ${styles.projectIntro} ${isRefonte ? styles.comparisonIntro : styles.previewIntro}`}>
        <Link className="back-link" href="/realisations"><ArrowLeft aria-hidden="true" size={17} /> Toutes les réalisations</Link>
        <div className={`studio-case-title ${styles.projectTitle}`}>
          <p className="studio-project-meta"><span>{project.sector} · {typeLabels[project.service]}</span><span>Concept fictif</span></p>
          <h1>{project.title}</h1>
        </div>
        <div className={`studio-case-deck ${styles.projectActions}`}>
          <p className="case-lead">{project.summary}</p>
          {demo && <Link className="button button--primary" href={`/demo/${demo.site}`} data-track={`view_demo_${demo.site}`}>
            Visiter la démo <ArrowRight aria-hidden="true" size={18} />
          </Link>}
          {demo && project.visit && <Link className="text-link case-visit-link" href={`/demo/${demo.site}${project.visit.path}`}>
            {project.visit.label} <ArrowRight aria-hidden="true" size={16} />
          </Link>}
        </div>
        {!isRefonte && (
          <figure className={`studio-case-figure ${styles.projectPreview}`}>
            <div className="case-visual">
              <Image src={preview.image} alt={preview.alt} width={1408} height={768} priority quality={88} sizes="(max-width: 760px) calc(100vw - 40px), (max-width: 1520px) 57vw, 880px" />
            </div>
            <figcaption>{project.title} · {preview.caption}</figcaption>
          </figure>
        )}
      </header>

      {isRefonte && <CompareProject project={project} />}

      <div className="container case-details">
        <section>
          <h2>Le brief</h2>
          <p>{project.brief}</p>
        </section>
        <section>
          <h2>Les choix de conception</h2>
          <p>{project.solution}</p>
        </section>
        <aside>
          <h2>Points travaillés</h2>
          <ul>{project.focus.map((item) => <li key={item}>{item}</li>)}</ul>
        </aside>
      </div>

      <section className="container case-cta">
        <div>
          <h2>Parlons du site dont vous avez besoin.</h2>
        </div>
        <Link className="button button--primary" href="/contact" data-track={`cta_case_${project.slug}`}>
          Démarrer un projet <ArrowRight aria-hidden="true" size={18} />
        </Link>
      </section>
    </article>
  );
}

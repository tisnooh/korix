import { SectionIntro } from "@/components/SectionIntro";

const pillars = [
  {
    title: "Attirer",
    text: "Une identité visuelle cohérente avec votre métier, reconnaissable dès les premières secondes.",
  },
  {
    title: "Convaincre",
    text: "Des contenus organisés autour des questions que vos prospects se posent avant de vous contacter.",
  },
  {
    title: "Développer",
    text: "Un site rapide, accessible et simple à faire évoluer lorsque votre activité avance.",
  },
] as const;

export function Mission() {
  return (
    <section className="section section--border" id="mission" aria-labelledby="mission-title">
      <div className="container split-section">
        <div>
          <SectionIntro
            id="mission-title"
            eyebrow="Notre mission"
            title="Un site qui aide vos clients à vous choisir."
            text="Nous travaillons le message, le parcours et la réalisation technique pour que votre offre soit comprise rapidement, sur ordinateur comme sur mobile."
          />
        </div>
        <div className="mission-grid">
          {pillars.map(({ title, text }) => (
            <article className="mission-pillar" key={title}>
              <h3>{title}</h3>
              <p>{text}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

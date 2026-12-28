"use client";

import { SimulationForm } from "../SimulationForm";

/* eslint-disable @next/next/no-img-element */
import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import Compare from "./Compare";
import s from "./Building.module.css";

const work = [
  ["Extension bois", "Une pièce de vie ouverte sur le jardin. La nouvelle façade suit le tracé du pin existant.", "extension-pin", "Extension en douglas accolée à la maison de pierre, sous le pin"],
  ["Rénovation complète", "Les cloisons du rez-de-chaussée ont laissé place à un salon traversant. L’escalier et les menuiseries ont été repris ensemble.", "1600573472550-8090b5e0745e", "Séjour lumineux et escalier en bois"],
  ["Agencement sur mesure", "Dans le prolongement de la chambre, une paroi vitrée ponctuée de montants noirs sépare les usages sans couper la lumière.", "1600566753051-f0b89df2dd90", "Chambre avec verrière sur mesure"],
];
const briefs = [
  { title: "L’extension sous le pin", area: 32, constraint: "Conserver le pin et l’accès au jardin pendant les travaux.", scope: "Ossature bois, baie coulissante et jonction avec le mur en pierre." },
  { title: "Une maison traversante", area: 76, constraint: "Faire entrer la lumière sans déplacer l’escalier.", scope: "Redistribution des pièces, reprise des réseaux et sol continu au rez-de-chaussée." },
  { title: "La verrière de la chambre", area: 18, constraint: "Préserver la lumière naturelle dans le coin bureau.", scope: "Cloison vitrée, montants en acier et rangement intégré." },
];
const towns = ["Nantes", "Rezé", "Orvault"];
const anchors = ["chantier-nantes", "chantier-reze", "chantier-orvault"];
function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}
function getHash() { return window.location.hash; }
function getServerHash() { return ""; }
const photo = (id: string) => "/assets/demos/refontes/" + id + ".webp";

function Quote({ project, onClear }: { project: number | null; onClear: () => void }) {
  const brief = project === null ? null : briefs[project];
  const [detail, setDetail] = useState("");
  return <section id="devis" className={s.quote}>
    <div><h2>Demander un devis</h2><p>Nous intervenons à Nantes, Rezé et Orvault. Périmètre fictif, aucune donnée transmise.</p>
      {brief && <p className={s.quoteOrigin}>Informations reprises de « {brief.title} ».</p>}
    </div>
    {detail ? <div role="status"><h3>Demande simulée</h3><p>{detail}</p><p>Dans un projet réel, une visite technique permettrait de chiffrer les travaux.</p><button onClick={() => { setDetail(""); onClear(); }}>Recommencer</button></div> :
      <SimulationForm onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setDetail([data.get("type"), data.get("town"), data.get("area") + " m²", data.get("date")].join(" · "));
      }}>
        <label>Travaux<select name="type" defaultValue={project === null ? undefined : work[project][0]}>{work.map(([name]) => <option key={name}>{name}</option>)}</select></label>
        <label>Commune<select name="town" defaultValue={project === null ? undefined : towns[project]}>{towns.map(town => <option key={town}>{town}</option>)}</select></label>
        <label>Surface en m²<input name="area" type="number" placeholder="45" defaultValue={brief?.area} required min="1" max="2000" /></label>
        <label>Démarrage souhaité<select name="date"><option>Dans les 3 mois</option><option>Dans les 6 mois</option><option>À définir</option></select></label>
        <button>Simuler la demande →</button>
      </SimulationForm>}
  </section>;
}

export default function Building({ before }: { before: boolean }) {
  const [quote, setQuote] = useState<{ project: number | null; key: number }>({ project: null, key: 0 });
  const hash = useSyncExternalStore(subscribeToHash, getHash, getServerHash);
  const [selection, setSelection] = useState<{ hash: string; index: number }>();
  const linkedProject = anchors.indexOf(hash.slice(1));
  const index = selection?.hash === hash || linkedProject === -1
    ? selection?.index ?? 0
    : linkedProject;
  function select(index: number, anchor = hash) { setSelection({ hash: anchor, index }); }
  const [title, description, id, alt] = work[index];
  const brief = briefs[index];
  return <div className={before ? s.old : s.site}>
    <Compare before={before} site="pierreligne" />
    <div className={s.wrap}>
      <header>
        <a className={s.brand} href="#atelier"><img src="/assets/demos/pierreligne.svg" alt="" width="50" height="50"/>Pierre Ligne</a>
        <nav aria-label="Navigation Pierre Ligne"><a href="#metiers">Métiers</a><a href="#chantiers">Chantiers</a><a href="#devis">Devis ↗</a></nav>
      </header>
      {before ? <section id="atelier" className={s.welcome}>
        <h1>Bienvenue chez Pierre Ligne</h1>
        <img src={photo(work[0][2])} alt={work[0][3]} />
        <p>Pour vos travaux de rénovation et d’agrandissement à Nantes et dans son agglomération, notre entreprise de bâtiment vous accompagne du gros œuvre aux finitions.</p>
        <a href="#devis">Cliquez ici pour une demande de devis</a>
      </section> : <section id="atelier" className={s.cover}>
        <div className={s.drawing}>
          <div className={s.measure}>Nantes et alentours</div>
          <h1>Construire<br/>avec<br/>l’existant.</h1>
          <p>Rénovation de maisons, extensions bois et agencements sur mesure.</p>
          <a href="#chantiers">Feuilleter les chantiers ↓</a>
          <svg viewBox="0 0 420 150" fill="none" stroke="currentColor" aria-hidden="true">
            <path d="M2 142H416M238 142V64L317 12L395 64V142M230 65L317 7L403 65M235 64H399M317 7V0M277 32V11H292V21M297 84H338V132H297ZM317 84V132M297 102H338M25 142V69H259V142M22 75H261M61 142V86H217V142M113 86V142M165 86V142M33 76V142M41 76V142M49 76V142M226 76V142M234 76V142M242 76V142M250 76V142M14 68V143M8 70H20M8 140H20"/>
          </svg>
        </div>
        <figure className={s.hero}>
          <img src={photo(work[0][2])} alt={work[0][3]} fetchPriority="high"/>
          <figcaption><span>{towns[0]} · {briefs[0].area} m²</span><strong>{briefs[0].title}</strong></figcaption>
        </figure>
      </section>}
      <section id="metiers" className={s.trades}>
        <h2>Nos métiers</h2>
        <div>{["Fondations, ossature, isolation et raccords de toiture.", "Reprise des volumes, réseaux, sols et finitions.", "Verrières, rangements intégrés et menuiserie intérieure."].map((text, i) =>
          <a key={text} href="#chantiers" onClick={() => select(i, "#chantiers")}><h3>{work[i][0]} ↘</h3><p>{text}</p></a>)}</div>
      </section>
      <section className={s.gallery} id="chantiers" aria-label="Galerie des chantiers">
        {anchors.map(anchor => <span className={s.galleryAnchor} id={anchor} key={anchor} aria-hidden="true" />)}
        {before ? <img key={id} src={photo(id)} alt={alt} loading="lazy" /> :
          <figure className={s.projectPlate}>
            <img key={id} src={photo(id)} alt={alt} loading="lazy" />
            <figcaption className={s.projectStamp}>
              <span>{towns[index]} / {title}</span>
              <p><strong>{brief.area}</strong><span>m² <br />Surface du chantier</span></p>
            </figcaption>
          </figure>}
        <div><h2>Chantiers</h2><small>Projets fictifs · Photos d’illustration</small>
          <div aria-live="polite">
            <h3>{brief.title}</h3>
            {before && <p>{towns[index]} · {title} · {brief.area} m²</p>}
            <p>{description}</p>
            <dl className={s.projectFacts}>
              <dt>Contrainte</dt><dd>{brief.constraint}</dd>
              <dt>Travaux</dt><dd>{brief.scope}</dd>
            </dl>
          </div>
          <div className={s.controls}>
            <button aria-label="Chantier précédent" onClick={() => select((index + work.length - 1) % work.length)}>←</button>
            {index + 1} / {work.length}
            <button aria-label="Chantier suivant" onClick={() => select((index + 1) % work.length)}>→</button>
          </div>
          <div className={s.caseLinks}>
            {before ? <a href="#devis">Accéder au formulaire de devis</a> : <a className={s.quoteLink} href="#devis" onClick={() => { select(index, "#devis"); setQuote({ project: index, key: quote.key + 1 }); }}>Préparer un devis pour ces travaux</a>}
            <a className={s.versionLink} href={`/demo/pierreligne${before ? "" : "/avant"}#${anchors[index]}`}>{before ? "Voir le chantier sur le site refondu" : "Comparer ce chantier avant refonte"}</a>
            {!before && <p>Le devis reprend le métier, la commune et la surface du chantier sélectionné.</p>}
          </div>
        </div>
      </section>
      {!before && <section className={s.steps} aria-labelledby="preparation">
        <h2 id="preparation">Préparer les travaux</h2>
        <ol>
          <li><h3>Définir le périmètre</h3><p>Préparez le plan de la pièce et quelques photos des accès, des murs et du sol à reprendre.</p></li>
          <li><h3>Vérifier sur place</h3><p>Le relevé sert à confirmer les mesures, l’état des supports et les contraintes de livraison.</p></li>
          <li><h3>Relire le devis</h3><p>Le devis précise les lots concernés, les finitions prévues et les étapes d’intervention.</p></li>
        </ol>
      </section>}
      <Quote key={quote.key} project={quote.project} onClear={() => setQuote({ project: null, key: quote.key + 1 })}/>
      <footer><a href="#atelier">Pierre Ligne ↑</a><Link href="/realisations">Retour à KORIX</Link></footer>
    </div>
  </div>;
}

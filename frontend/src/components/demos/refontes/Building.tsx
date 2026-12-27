"use client";

import { SimulationForm } from "../SimulationForm";

/* eslint-disable @next/next/no-img-element */
import { useState } from "react";
import Link from "next/link";
import Compare from "./Compare";
import s from "./Building.module.css";

const work = [
  ["Extension bois", "Une pièce de vie ouverte sur le jardin. La nouvelle façade suit le tracé du pin existant.", "extension-pin", "Extension en douglas accolée à la maison de pierre, sous le pin"],
  ["Rénovation complète", "Les cloisons du rez-de-chaussée ont laissé place à un salon traversant. L’escalier et les menuiseries ont été repris ensemble.", "1600573472550-8090b5e0745e", "Séjour lumineux et escalier en bois"],
  ["Agencement sur mesure", "Dans le prolongement de la chambre, une paroi vitrée ponctuée de montants noirs sépare les usages sans couper la lumière.", "1600566753051-f0b89df2dd90", "Chambre avec verrière sur mesure"],
];
const towns = ["Nantes", "Rezé", "Orvault"];
const photo = (id: string) => "/assets/demos/refontes/" + id + ".webp";

function Quote() {
  const [detail, setDetail] = useState("");
  return <section id="devis" className={s.quote}>
    <div><h2>Demander un devis</h2><p>Nous intervenons à Nantes, Rezé et Orvault. Périmètre fictif, aucune donnée transmise.</p></div>
    {detail ? <div role="status"><h3>Demande simulée</h3><p>{detail}</p><p>Dans un projet réel, une visite technique permettrait de chiffrer les travaux.</p><button onClick={() => setDetail("")}>Recommencer</button></div> :
      <SimulationForm onSubmit={event => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        setDetail([data.get("type"), data.get("town"), data.get("area") + " m²", data.get("date")].join(" · "));
      }}>
        <label>Travaux<select name="type">{work.map(([name]) => <option key={name}>{name}</option>)}</select></label>
        <label>Commune<select name="town">{towns.map(town => <option key={town}>{town}</option>)}</select></label>
        <label>Surface en m²<input name="area" type="number" placeholder="45" required min="1" max="2000" /></label>
        <label>Démarrage souhaité<select name="date"><option>Dans les 3 mois</option><option>Dans les 6 mois</option><option>À définir</option></select></label>
        <button>Simuler la demande →</button>
      </SimulationForm>}
  </section>;
}

export default function Building({ before }: { before: boolean }) {
  const [index, setIndex] = useState(0);
  const [title, description, id, alt] = work[index];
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
        <div className={s.hero}><img src={photo("1600566753190-17f0baa2a6c3")} alt="Façade contemporaine en bois avec une avancée vitrée" fetchPriority="high"/></div>
      </section>}
      <section id="metiers" className={s.trades}>
        <h2>Nos métiers</h2>
        <div>{["Fondations, ossature, isolation et raccords de toiture.", "Reprise des volumes, réseaux, sols et finitions.", "Verrières, rangements intégrés et menuiserie intérieure."].map((text, i) =>
          <a key={text} href="#chantiers" onClick={() => setIndex(i)}><h3>{work[i][0]} ↘</h3><p>{text}</p></a>)}</div>
      </section>
      <section className={s.gallery} id="chantiers" aria-label="Galerie des chantiers">
        <img key={id} src={photo(id)} alt={alt} loading="lazy" />
        <div><h2>Chantiers</h2><small>Projets fictifs · Photos d’illustration</small>
          <div aria-live="polite"><h3>{title}</h3><p>{towns[index]} · {description}</p></div>
          <div className={s.controls}>
            <button aria-label="Chantier précédent" onClick={() => setIndex((index + work.length - 1) % work.length)}>←</button>
            {index + 1} / {work.length}
            <button aria-label="Chantier suivant" onClick={() => setIndex((index + 1) % work.length)}>→</button>
          </div>
        </div>
      </section>
      <Quote/>
      <footer><a href="#atelier">Pierre Ligne ↑</a><Link href="/realisations">Retour à KORIX</Link></footer>
    </div>
  </div>;
}

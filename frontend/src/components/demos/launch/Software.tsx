"use client";

import Image from "next/image";
import { useState, useRef } from "react";
import Link from "next/link";
import s from "./Software.module.css";

const work = [
  { title: "Jazz au quai", stock: "200 affiches A2", time: 90, inks: "Bleu • Saumon" },
  { title: "Formes libres", stock: "80 carnets A5", time: 120, inks: "Citron • Noir" },
  { title: "Ciné-club", stock: "500 billets", time: 60, inks: "Rose • Prune" },
];
const hour = (m: number) => Math.floor(m / 60) + "h" + String(m % 60).padStart(2, "0");

function Planner() {
  const [queue, setQueue] = useState([0, 1, 2]);
  const [current, select] = useState(1);
  const jobs = useRef<HTMLDivElement>(null);
  function reorder(next: number[]) {
    const row = jobs.current;
    if (row && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const [index, node] of Array.from(row.children).entries()) {
        const shift = index - next.indexOf(queue[index]);
        node.getAnimations().forEach(animation => animation.cancel());
        if (!shift) continue;
        node.animate([{transform: `translateX(${shift * 100}%)`}, {transform: "translateX(0)"}],
          {duration: 320, easing: "cubic-bezier(.2,.75,.22,1)"});
      }
    }
    setQueue(next);
  }
  const job = work[current];
  const position = queue.indexOf(current);
  function moveTo(index: number) {
    const next = queue.filter(id => id !== current);
    next.splice(index, 0, current);
    reorder(next);
  }
  const start = (i: number) => queue.slice(0, i).reduce((sum, id) => sum + work[id].time, 510);
  return <section className={s.planner} id="planning" aria-label="Planning interactif">
    <div className={s.rail}><strong>Presse R2</strong><span>Mar. 12 mai</span><button onClick={() => {reorder([0,1,2]); select(1);}}>Réinitialiser</button></div>
    <p className={s.hint} id="instruction">Sélectionnez un imprimé pour changer son ordre de passage.</p>
    <div ref={jobs} className={s.jobs} role="group" aria-describedby="instruction" aria-label="File des tirages">
      {queue.map((id,i) => <button key={id} type="button" onClick={()=>select(id)} aria-pressed={id===current}>
        <span>{hour(start(i))}</span>
        <span aria-hidden="true" className={s.sheet} data-print={id}>
          {id===0 ? <><b>JAZZ</b><i>♪</i></> : id===1 ? <><b>formes<br/>libres</b><i>✳</i></> : <><b>Ciné<br/>club.</b><i>◉</i></>}
        </span>
        <strong>{work[id].title}</strong>
      </button>)}
    </div>
    <div className={s.ticket} aria-live="polite" aria-atomic="true">
      <h3>{job.title}</h3>
      <strong>{hour(start(position))} – {hour(start(position+1))}</strong>
      <span>{job.stock} · {job.inks}</span>
    </div>
    <div className={s.moves}>
      <button className={s.move} onClick={() => moveTo(position === 0 ? 2 : 0)}>
        {position === 0 ? "Passer en dernier" : "Passer en premier"} <span aria-hidden="true">{position === 0 ? "→" : "←"}</span>
      </button>
      <button className={s.move} onClick={() => moveTo(position === 1 ? 2 : 1)}>
        {position === 1 ? "En dernier" : "Au milieu"} <span aria-hidden="true">{position === 2 ? "←" : "→"}</span>
      </button>
    </div>
  </section>;
}

export default function Software() {
  const [team,setTeam] = useState("Atelier");
  const [signed,setSigned] = useState(false);
  return <div className={s.site}>
    <div className={s.notice}><Link href="/realisations/pliheure">← KORIX · Concept fictif</Link> <span>Données de démonstration</span></div>
    <nav aria-label="Navigation Pliheure">
      <Link className={s.logo} href="/demo/pliheure"><Image src="/assets/demos/pliheure.svg" alt="" width={36} height={36}/>Pliheure</Link>
      <a href="#planning">Planning</a><a href="#offres">Tarifs</a><a href="#questions">FAQ</a>
    </nav>
    <div className={s.hero}>
      <div>
        <h1>Tout l’atelier <br/>à la même <br/>heure.</h1>
        <p>Un tirage urgent ? Sur le planning partagé de votre imprimerie, déplacez un travail et les horaires suivants se recalent.</p>
        <a className={s.cta} href="#offres">Essayer Pliheure <span aria-hidden="true">↘</span></a>
      </div>
      <Planner/>
    </div>
    <section className={s.offers} id="offres">
      <div><h2>Une place pour chaque presse.</h2><p>Le matin, ouvrez la file des tirages. Retrouvez les encres et les quantités sur chaque fiche, puis fixez les priorités avec votre équipe.</p></div>
      <div className={s.prices}>
        <h3>Tarifs fictifs · par mois</h3>
        {["Solo","Atelier"].map((name,i)=><button key={name} onClick={()=>{setTeam(name);setSigned(false);}} aria-pressed={team===name}>
          <span>{name}<small>{i ? "3 presses · 6 personnes" : "1 presse · 1 personne"}</small></span><strong>{i ? "39" : "12"} €</strong>
        </button>)}
        {signed ? <div role="status">Inscription {team} simulée. Aucun compte créé. <a href="#planning">Tester le planning</a></div> :
          <button className={s.cta} onClick={()=>setSigned(true)}>Simuler l’inscription {team} ↗</button>}
      </div>
    </section>
    <section className={s.questions} id="questions">
      <h2>Côté atelier</h2>
      <details><summary>Comment est calculée l’heure de fin ?</summary>Les durées prévues sur chaque fiche s’additionnent à partir de 8h30. Déplacez le carnet de deux heures pour voir le départ des autres tirages changer.</details>
      <details><summary>Puis-je revenir à la file de départ ?</summary>Oui. Utilisez « Réinitialiser » au-dessus des imprimés. Rien n’est conservé après le rechargement de la page.</details>
      <details><summary>La démo inclut-elle plusieurs presses ?</summary>Seule la presse R2 est manipulable ici. Les deux formules illustrent la tarification du logiciel fictif, sans engagement ni paiement.</details>
      <Link href="/realisations">Toutes les réalisations KORIX ↗</Link>
    </section>
  </div>;
}

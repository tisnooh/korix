"use client";

import Image from "next/image";
import { useState, useRef, useEffect, useLayoutEffect } from "react";
import Link from "next/link";
import s from "./Software.module.css";

const work = [
  { title: "Jazz au quai", stock: "200 affiches A2", time: 90, inks: "Bleu • Saumon", deadline: 675 },
  { title: "Formes libres", stock: "80 carnets A5", time: 120, inks: "Citron • Noir", deadline: 780 },
  { title: "Ciné-club", stock: "500 billets", time: 60, inks: "Rose • Prune", deadline: 825 },
  { title: "Marché des fleurs", stock: "100 cartes A6", time: 45, inks: "Vert • Lime", deadline: 585 },
];
const initialQueue = [0, 1, 2];
const rushId = 3;
const hour = (m: number) => Math.floor(m / 60) + "h" + String(m % 60).padStart(2, "0");
const start = (queue: number[], position: number) =>
  queue.slice(0, position).reduce((sum, id) => sum + work[id].time, 510);

function Planner() {
  const [queue, setQueue] = useState(initialQueue);
  const [current, select] = useState(1);
  const jobs = useRef<HTMLDivElement>(null);
  const positionControl = useRef<HTMLSelectElement>(null);
  const previousPositions = useRef(new Map<string, DOMRect>());
  function reorder(next: number[]) {
    previousPositions.current.clear();
    if (jobs.current && next.length === queue.length && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
      for (const tile of Array.from(jobs.current.children)) {
        const id = tile.getAttribute("data-job");
        if (id !== null) previousPositions.current.set(id, tile.getBoundingClientRect());
      }
    }
    setQueue(next);
  }
  useLayoutEffect(() => {
    if (!jobs.current || !previousPositions.current.size) return;
    for (const tile of Array.from(jobs.current.children)) {
      const previous = previousPositions.current.get(tile.getAttribute("data-job") ?? "");
      if (!previous) continue;
      tile.getAnimations().forEach(animation => animation.cancel());
      const current = tile.getBoundingClientRect();
      const dx = previous.left - current.left;
      const dy = previous.top - current.top;
      if (dx || dy) tile.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: "none" }], {
        duration: 280, easing: "cubic-bezier(.2,.75,.22,1)",
      });
    }
    previousPositions.current.clear();
  }, [queue]);
  const job = work[current];
  const position = queue.indexOf(current);
  const end = start(queue, position + 1);
  const hasRush = queue.includes(rushId);
  useEffect(() => {
    if (hasRush) positionControl.current?.focus();
  }, [hasRush]);
  const lateCount = queue.filter((id, index) => start(queue, index + 1) > work[id].deadline).length;
  function moveTo(index: number) {
    const next = queue.filter(id => id !== current);
    next.splice(index, 0, current);
    reorder(next);
  }
  function addRush() {
    setQueue([...queue, rushId]);
    select(rushId);
  }
  function reset() {
    reorder(initialQueue);
    select(1);
  }
  return <section className={s.planner} id="planning" aria-label="Planning interactif">
    <div className={s.rail}><strong>Presse R2</strong><span>Mar. 12 mai</span><button onClick={reset}>Réinitialiser</button></div>
    <p className={s.hint} id="instruction">Sélectionnez un imprimé pour changer son ordre de passage.</p>
    <div ref={jobs} className={s.jobs} data-count={queue.length} role="group" aria-describedby="instruction" aria-label="File des tirages">
      {queue.map((id,i) => <button key={id} data-job={id} type="button" onClick={()=>select(id)} aria-pressed={id===current}>
        <span>{hour(start(queue, i))}</span>
        <span aria-hidden="true" className={s.sheet} data-print={id}>
          {id===0 && <><b>JAZZ</b><i>♪</i></>}
          {id===1 && <><b>formes<br/>libres</b><i>✳</i></>}
          {id===2 && <><b>Ciné<br/>club.</b><i>◉</i></>}
          {id===rushId && <><b>Marché<br/>des fleurs</b><i>✿</i></>}
        </span>
        <strong>{work[id].title}<small>{work[id].time} min</small></strong>
      </button>)}
    </div>
    <div className={s.ticket} aria-live="polite" aria-atomic="true">
      <h3>{job.title}</h3>
      <strong>{hour(start(queue, position))} – {hour(end)}</strong>
      <span>{job.stock} · {job.inks}</span>
      {hasRush && <span className={s.deadline} data-late={end > job.deadline}>
        Échéance {hour(job.deadline)} · {end > job.deadline ? `${end - job.deadline} min de retard` : "Tenue"}
      </span>}
    </div>
    <div className={s.moves}>
      <button className={s.move} onClick={() => moveTo(position === 0 ? queue.length - 1 : 0)}>
        {position === 0 ? "Passer en dernier" : "Passer en premier"} <span aria-hidden="true">{position === 0 ? "→" : "←"}</span>
      </button>
      {hasRush ? <label className={s.position}>Position dans la file
        <select ref={positionControl} value={position} onChange={event => moveTo(Number(event.target.value))}>
          {queue.map((id, index) => <option key={id} value={index}>{index + 1} sur {queue.length}</option>)}
        </select>
      </label> : <button className={s.move} onClick={() => moveTo(position === 1 ? 2 : 1)}>
          {position === 1 ? "En dernier" : "Au milieu"} <span aria-hidden="true">{position === 2 ? "←" : "→"}</span>
        </button>}
    </div>
    <div className={s.scenario}>
      <p>Un client avance son retrait à {hour(work[rushId].deadline)}.</p>
      {hasRush ? <p aria-live="polite">{lateCount === 0 ? "Tous les retraits sont à l’heure." : `${lateCount} tirage${lateCount > 1 ? "s" : ""} en retard sur la file.`} Fin de presse à {hour(start(queue, queue.length))}.</p>
        : <button type="button" onClick={addRush}>Insérer le tirage urgent</button>}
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
        <p>L’atelier ouvre à 8h30. Un nouveau tirage bouscule la matinée. Déplacez-le dans la file et voyez quels retraits changent.</p>
        <a className={s.cta} href="#planning">Essayer Pliheure <span aria-hidden="true">↘</span></a>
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
      <details><summary>Comment est calculée l’heure de fin ?</summary>Les durées prévues sur chaque fiche s’additionnent à partir de 8h30. En ajoutant le tirage du marché, vous voyez quels retraits seront décalés selon sa place dans la file.</details>
      <details><summary>Puis-je revenir à la file de départ ?</summary>Oui. Utilisez « Réinitialiser » au-dessus des imprimés. Rien n’est conservé après le rechargement de la page.</details>
      <details><summary>La démo inclut-elle plusieurs presses ?</summary>Seule la presse R2 est manipulable ici. Les deux formules illustrent la tarification du logiciel fictif, sans engagement ni paiement.</details>
      <Link href="/realisations">Toutes les réalisations KORIX ↗</Link>
    </section>
  </div>;
}

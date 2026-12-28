"use client";

import { SimulationForm } from "../SimulationForm";

import Image from "next/image";
import { useRef, useState, type PointerEvent } from "react";
import Link from "next/link";
import Racket from "./Racket";
import s from "./Sport.module.css";

const paints = [["Lave","#ff5537"],["Givre","#a5dbf3"],["Soufre","#d3ed46"]];
const angles = ["Ensemble","Tamis","Grip"];
const inspection = [
  { title: "Le profil V01", copy: "Vue complète du cadre en goutte d’eau, du pont ouvert et de la dragonne." },
  { title: "Les perforations du tamis", copy: "Les perçages s’écartent vers le bord du cadre. La trame reste visible entre les rangées." },
  { title: "La prise en main", copy: "Le ruban nervuré se termine contre une bague assortie au coloris, au-dessus du pont." },
];

export default function Sport(){
  const [tone,setTone] = useState(0);
  const [view,setView] = useState(0);
  const [amount,setAmount] = useState("1");
  const [confirmed,confirm] = useState(false);
  const [color,ink] = paints[tone];
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const currentView = inspection[view];

  function startSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "touch" && event.isPrimary) {
      swipeStart.current = { x: event.clientX, y: event.clientY };
    }
  }

  function endSwipe(event: PointerEvent<HTMLDivElement>) {
    if (event.pointerType !== "touch" || !event.isPrimary) return;
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;
    const horizontal = event.clientX - start.x;
    const vertical = event.clientY - start.y;
    if (Math.abs(horizontal) > 40 && Math.abs(horizontal) > Math.abs(vertical) * 1.5) {
      setView(previous => (previous + (horizontal < 0 ? 1 : -1) + angles.length) % angles.length);
    }
  }
  return <div className={s.site}>
    <Link className={s.note} href="/realisations/veltrek">← KORIX · Concept fictif · Précommande simulée</Link>
    <nav aria-label="Navigation Veltrek">
      <Link href="/demo/veltrek" className={s.logo}><Image src="/assets/demos/veltrek.svg" alt="" width={42} height={42}/>Veltrek</Link>
      <a href="#profil">Profil</a><a href="#studio">Vues</a><a href="#serie">Précommande ↗</a>
    </nav>
    <section className={s.hero}>
      <div className={s.court} aria-hidden="true"/>
      <h1>V01<span>Raquette de padel</span></h1>
      <div className={s.fly}><Racket ink={ink}/></div>
      <a href="#studio">Choisir mon coloris ↓</a>
    </section>
    <section className={s.story} id="profil">
      <div className={s.stick}><div className={s.orbit}><Racket ink={ink}/></div></div>
      <div className={s.storyText}>
        <div><h2>Du haut<br/>du tamis.</h2><p>Une silhouette en goutte d’eau. Les perforations suivent le contour du cadre, jusqu’à la pointe du V.</p><strong>Face tressée / épaisseur 38 mm</strong></div>
        <div><h2>Au bout<br/>du grip.</h2><p>Le pont ouvert rejoint une poignée nervurée. Une bague assortie au tamis marque le départ du ruban.</p><strong>Longueur 45 cm / masse 365 g</strong><small>Caractéristiques fictives du modèle V01.</small></div>
      </div>
    </section>
    <section id="studio" className={s.studio}>
      <figure className={s.inspection}>
        <div className={s.stage} style={{backgroundColor:ink}}>
          <div className={s.dragArea} data-racket-inspection onPointerDown={startSwipe} onPointerUp={endSwipe} onPointerCancel={event => { if (event.isPrimary) swipeStart.current = null; }}>
            <div className={s.zoom} data-view={view}><Racket ink={ink}/></div>
          </div>
          <div className={s.angles} role="group" aria-label="Angles de la raquette">
            {angles.map((angle,index)=><button type="button" key={angle} onClick={()=>setView(index)} aria-pressed={index===view}>{angle}</button>)}
          </div>
        </div>
        <figcaption className={s.caption}>
          <div className={s.viewDescription} aria-live="polite">
            <strong>{currentView.title}</strong>
            <span>{currentView.copy}</span>
          </div>
          <span className={s.swipeTip}>Balayez l’image pour passer à la vue suivante.</span>
          <div className={s.tones} role="group" aria-label="Coloris de la V01">
            {paints.map(([name, paint], index) => <button type="button" key={name} onClick={() => { setTone(index); confirm(false); }} aria-pressed={tone === index}>
              <i style={{ backgroundColor: paint }} />{name}
            </button>)}
          </div>
        </figcaption>
      </figure>
      <div className={s.order} id="serie">
        <h2>V01 / {color}</h2><p>Raquette et dragonne</p>
        {confirmed ? <div role="status"><h3>Précommande simulée</h3><p>{amount} × V01 {color} · {Number(amount)*165} € fictifs. Aucun débit, aucun envoi.</p><button className={s.action} onClick={()=>confirm(false)}>Recommencer</button></div> :
          <SimulationForm onSubmit={e=>{e.preventDefault();confirm(true);}}>
            <label>Quantité<select value={amount} onChange={e=>setAmount(e.target.value)}>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select></label>
            <button type="submit" className={s.action}>Simuler la précommande · {Number(amount)*165} €</button>
            <small>Prix fictif. Aucun paiement demandé.</small>
          </SimulationForm>}
        <details className={s.specifications}>
          <summary>Dimensions et contenu de la boîte</summary>
          <dl>
            <div><dt>Cadre</dt><dd>45 cm · 38 mm d’épaisseur</dd></div>
            <div><dt>Masse indicative</dt><dd>365 g</dd></div>
            <div><dt>Inclus</dt><dd>Raquette montée, grip et dragonne</dd></div>
          </dl>
          <small>Caractéristiques fictives du modèle V01.</small>
        </details>
        <Link href="/realisations">Toutes les réalisations KORIX ↗</Link>
      </div>
    </section>
  </div>;
}

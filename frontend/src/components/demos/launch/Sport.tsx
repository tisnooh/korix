"use client";

import { SimulationForm } from "../SimulationForm";

import Image from "next/image";
import {useState} from "react";
import Link from "next/link";
import Racket from "./Racket";
import s from "./Sport.module.css";

const paints = [["Lave","#ff5537"],["Givre","#a5dbf3"],["Soufre","#d3ed46"]];
const angles = ["Ensemble","Tamis","Grip"];

export default function Sport(){
  const [tone,setTone] = useState(0);
  const [view,setView] = useState(0);
  const [amount,setAmount] = useState("1");
  const [confirmed,confirm] = useState(false);
  const [color,ink] = paints[tone];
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
      <div className={s.stage} style={{backgroundColor:ink}}>
        <div className={s.zoom} data-view={view}><Racket ink={ink}/></div>
        <div className={s.angles}>{angles.map((a,i)=><button key={a} onClick={()=>setView(i)} aria-pressed={i===view}>{a}</button>)}</div>
      </div>
      <div className={s.order} id="serie">
        <h2>V01 / {color}</h2><p>Padel · Raquette et dragonne</p>
        <div className={s.tones}>{paints.map(([name,paint],i)=><button key={name} onClick={()=>{setTone(i);confirm(false);}} aria-pressed={tone===i}><i style={{backgroundColor:paint}}/>{name}</button>)}</div>
        {confirmed ? <div role="status"><h3>Précommande simulée</h3><p>{amount} × V01 {color} · {Number(amount)*165} € fictifs. Aucun débit, aucun envoi.</p><button className={s.action} onClick={()=>confirm(false)}>Recommencer</button></div> :
          <SimulationForm onSubmit={e=>{e.preventDefault();confirm(true);}}>
            <label>Quantité<select value={amount} onChange={e=>setAmount(e.target.value)}>{[1,2,3,4].map(n=><option key={n}>{n}</option>)}</select></label>
            <button type="submit" className={s.action}>Simuler la précommande · {Number(amount)*165} €</button>
            <small>Prix fictif. Aucun paiement demandé.</small>
          </SimulationForm>}
        <Link href="/realisations">Toutes les réalisations KORIX ↗</Link>
      </div>
    </section>
  </div>;
}

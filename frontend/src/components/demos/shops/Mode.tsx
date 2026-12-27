"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { getDemo } from "@/lib/demos";
import { useBasket } from "./Basket";
import m from "./Mode.module.css";

const looks = [
  { title:"Ensemble Tempo", line:"Studio", price:148, text:"Coupe ample, veste courte à col haut et pantalon à cordon.", options:[["Soleil",4],["Sable",0]] },
  { title:"Robe Traverse", line:"Rivage", price:112, text:"Une jupe portefeuille qui suit le mouvement. Deux interprétations, à manches courtes ou à bretelles.", options:[["Fleurs",3],["Ciel",9]] },
  { title:"Manteau Minuit", line:"Studio", price:235, text:"Laine mélangée, deux poches profondes. Ceinturé en camel, boutonné en carreaux.", options:[["Camel",11],["Carreaux",2]] },
  { title:"Blouson Rebel", line:"Studio", price:189, text:"Un blouson court zippé, col à pressions et doublure satinée.", options:[["Encre",13]] },
] as const;
const pic = (id:number) => "/assets/demos/shops/vive-"+id+".webp";

export default function Mode() {
  const [collection, filter] = useState("Tout");
  const [look, choose] = useState<(typeof looks)[number]>(looks[0]);
  const [version, select] = useState(0);
  const [size, setSize] = useState("M");
  const bag = useBasket();
  const [tone,image] = look.options[version];
  return <div className={m.mode}>
    <nav aria-label="Navigation Trame Vive">
      <Link href="/demo/tramevive" className={m.logo}>trame✳vive</Link>
      <a href="#collection">Collection</a>
      <button onClick={bag.open}>Panier ({bag.count})</button>
    </nav>
    <div className={m.cover}>
      <Image src={pic(4)} alt="Ensemble jaune sur un terrain de basket" width={1400} height={1800} unoptimized priority />
      <div>
        <Link className={m.back} href={"/realisations/"+getDemo("tramevive")?.project}>Concept fictif KORIX · Retour au projet ↗</Link>
        <h1>Dehors<br/>tout<br/>l’été.</h1>
        <a href="#collection">Voir les silhouettes <span aria-hidden>↓</span></a>
      </div>
      <Image src={pic(3)} alt="Robe fleurie au vent sur la côte" width={900} height={1300} unoptimized priority />
    </div>
    <section className={m.index} id="collection">
      <h2>Les silhouettes</h2>
      <div>{["Tout","Studio","Rivage"].map(line=><button key={line} aria-pressed={collection===line} onClick={()=>filter(line)}>{line}</button>)}</div>
      <div className={m.grid}>{looks.filter(item=>collection==="Tout"||item.line===collection).map(item=>
        <a key={item.title} href="#essayage" onClick={()=>{choose(item);select(0);setSize("M");}}>
          <Image unoptimized src={pic(item.options[0][1])} alt="" width={900} height={1200}/>
          <span>{item.title} <b>{item.price} €</b></span>
        </a>)}</div>
    </section>
    <section id="essayage" className={m.detail}>
      <Image unoptimized src={pic(image)} key={image} alt={look.title+" · "+tone} width={900} height={1200}/>
      <div><h2>{look.title}</h2><p>{look.text}</p>
        <fieldset><legend>Coloris et coupe</legend>{look.options.map(([name],i)=><button key={name} onClick={()=>select(i)} aria-pressed={i===version}>{name}</button>)}</fieldset>
        <fieldset><legend>Taille</legend>{["XS","S","M","L","XL"].map(v=><button key={v} onClick={()=>setSize(v)} aria-pressed={v===size}>{v}</button>)}</fieldset>
        <details><summary>Guide des tailles</summary><p>Tour de poitrine en cm</p><p>XS 78–82 · S 83–87 · M 88–92 · L 93–97 · XL 98–102</p></details>
        <button className={m.add} onClick={()=>bag.add([look.title,tone,size].join(" · "),look.price)}>Ajouter au panier — {look.price} €</button>
        <a href="#collection">Retour à la collection ↑</a>
      </div>
    </section>
    {bag.panel}
  </div>;
}

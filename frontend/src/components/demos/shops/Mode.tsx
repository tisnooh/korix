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
const sizes = ["XS","S","M","L","XL"] as const;
type Size = typeof sizes[number];
const fittings: Record<typeof looks[number]["title"], {fabric:string; fit:string; style:string}> = {
  "Ensemble Tempo": {fabric:"Toile de coton lavé, taille réglable par cordon.", fit:"Veste et pantalon amples. Prenez votre taille habituelle pour garder le volume des photos.", style:"Portez la veste ouverte sur un débardeur ajusté."},
  "Robe Traverse": {fabric:"Viscose fluide, ceinture à nouer sur le côté.", fit:"Coupe ajustée à la poitrine et libre aux hanches. Entre deux tailles, prenez la plus grande.", style:"Nouez la ceinture sur le devant ou décalez le nœud sur la hanche."},
  "Manteau Minuit": {fabric:"Laine mélangée, doublure lisse et poches plaquées.", fit:"Épaules descendues. La coupe laisse la place à un pull épais.", style:"Serrez la ceinture pour marquer la taille ou portez le manteau ouvert."},
  "Blouson Rebel": {fabric:"Tissu dense, fermeture en métal et doublure satinée.", fit:"Longueur à la taille et emmanchure ajustée. Entre deux tailles, prenez la plus grande.", style:"Associez le blouson court à un pantalon taille haute."},
};
const pic = (id:number) => "/assets/demos/shops/vive-"+id+".webp";

export default function Mode() {
  const [collection, filter] = useState("Tout");
  const [look, choose] = useState<(typeof looks)[number]>(looks[0]);
  const [version, select] = useState(0);
  const [size, setSize] = useState<Size>("M");
  const [chest,setChest] = useState("");
  const measurement = Math.round(Number(chest));
  const measuredSize = chest.trim() && measurement >= 78 && measurement <= 102
    ? sizes[Math.min(Math.floor((measurement - 78) / 5), sizes.length - 1)]
    : null;
  const bag = useBasket();
  const [tone,image] = look.options[version];
  const fitting = fittings[look.title];
  const pairing = looks[look.line === "Rivage" ? 0 : 1];
  function open(item:typeof looks[number]) {
    choose(item);
    select(0);
    setSize("M");
  }
  return <div className={m.mode}>
    <nav aria-label="Navigation Trame Vive">
      <Link href="/demo/tramevive" className={m.logo}>trame✳vive</Link>
      <a href="#collection">Collection</a>
      <button onClick={bag.open}>Panier ({bag.count})</button>
    </nav>
    <div className={m.cover}>
      <Image src={pic(4)} alt="Ensemble jaune sur un terrain de basket" width={1400} height={1800} unoptimized priority />
      <div className={m.coverCopy}>
        <Link className={m.back} href={"/realisations/"+getDemo("tramevive")?.project}>Concept fictif KORIX · Retour au projet ↗</Link>
        <h1>Dehors<br className={m.coverBreak}/> tout l’été.</h1>
        <a href="#collection">Voir les silhouettes <span aria-hidden>↓</span></a>
      </div>
      <Image src={pic(3)} alt="Robe fleurie au vent sur la côte" width={900} height={1300} unoptimized priority />
    </div>
    <section className={m.index} id="collection">
      <h2>Les silhouettes</h2>
      <div>{["Tout","Studio","Rivage"].map(line=><button key={line} aria-pressed={collection===line} onClick={()=>filter(line)}>{line}</button>)}</div>
      <div className={m.grid}>{looks.filter(item=>collection==="Tout"||item.line===collection).map(item=>
        <a key={item.title} href="#essayage" onClick={()=>open(item)}>
          <Image unoptimized src={pic(item.options[0][1])} alt="" width={900} height={1200}/>
          <span>{item.title} <b>{item.price} €</b></span><small>{item.options.map(([tone])=>tone).join(" / ")}</small>
        </a>)}</div>
    </section>
    <section id="essayage" className={m.detail}>
      <figure className={m.lookPhoto}>
        <div><Image unoptimized src={pic(image)} key={image} alt={look.title+" · "+tone} width={900} height={1200}/></div>
        <figcaption><span aria-live="polite">{look.line} / {tone}</span>{look.options.length > 1 && <span>{version + 1} sur {look.options.length}</span>}</figcaption>
      </figure>
      <div className={m.fittingCopy}><h2>{look.title}</h2><p>{look.text}</p>
        <fieldset><legend>Coloris et coupe</legend>{look.options.map(([name],i)=><button key={name} onClick={()=>select(i)} aria-pressed={i===version}>{name}</button>)}</fieldset>
        <fieldset className={m.sizeRow}><legend>Taille</legend>{sizes.map(v=><button key={v} onClick={()=>setSize(v)} aria-pressed={v===size}>{v}</button>)}</fieldset>
        <details className={m.fitting}>
          <summary>Guide des tailles</summary>
          <table>
            <caption>Tour de poitrine en cm</caption>
            <tbody>{sizes.map((label,i)=><tr key={label} data-match={label===measuredSize}><th scope="row">{label}</th><td>{78+i*5} à {82+i*5} cm</td></tr>)}</tbody>
          </table>
          <label>Votre tour de poitrine en cm
            <input type="number" inputMode="decimal" value={chest} onChange={event=>setChest(event.target.value)} />
          </label>
          <div aria-live="polite">
            {measuredSize && <p>Taille conseillée pour cette mesure <strong>{measuredSize}</strong></p>}
            {chest && !measuredSize && <p>Cette mesure sort de la grille de la collection, de 78 à 102 cm.</p>}
          </div>
          {measuredSize && <button type="button" className={m.apply} onClick={()=>setSize(measuredSize)}>Choisir {measuredSize}</button>}
        </details>
        <button className={m.add} onClick={()=>bag.add([look.title,tone,size].join(" · "),look.price)}>Ajouter au panier — {look.price} €</button>
        <details className={m.fitting}><summary>Matière, coupe et conseils</summary>
          <dl><div><dt>Matière</dt><dd>{fitting.fabric}</dd></div><div><dt>Coupe</dt><dd>{fitting.fit}</dd></div><div><dt>À porter</dt><dd>{fitting.style}</dd></div></dl>
        </details>
        <a href="#collection">Retour à la collection ↑</a>
      </div>
    </section>
    <aside className={m.editorial} aria-labelledby="trame-association">
      <Image unoptimized src={pic(pairing.options[0][1])} alt={pairing.title} width={600} height={800}/>
      <div>
        <h2 id="trame-association">{look.line === "Studio" ? "Du studio au rivage." : "Une autre coupe pour l’été."}</h2>
        <p>{pairing.text}</p>
        <a href="#essayage" onClick={()=>open(pairing)}>Essayer cette silhouette <span aria-hidden>↗</span></a>
      </div>
    </aside>
    {bag.panel}
  </div>;
}

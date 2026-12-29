"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useBasket } from "./Basket";
import a from "./Auto.module.css";

const cars = ["Vega 1.6","Altair GT","Nova RS"];
const parts = [
  ["PX-480","Disque ventilé","Freinage",185,[0,1],"Acier • 320 mm • 5 points"],
  ["PX-228","Jante étoile","Roues",320,[1,2],"Alliage satiné • 18 pouces"],
  ["PX-680","Poulie allégée","Transmission",98,[0,2],"Aluminium • 120 mm • 6 gorges"],
  ["PX-410","Disque rainuré","Freinage",212,[1],"Acier • 350 mm • 5 points"],
  ["PX-125","Jante turbine","Roues",279,[0,2],"Alliage graphite • 17 pouces"],
  ["PX-702","Poulie anodisée","Transmission",135,[2],"Aluminium • 110 mm • 5 gorges"],
] as const;
type Part = (typeof parts)[number];
const workshop: Record<Part[0], {usage:string; checks:readonly [string,string][]}> = {
  "PX-480": {usage:"Disque ventilé pour les trajets quotidiens. Les deux pistes sont séparées par une entretoise ventilée.", checks:[["Diamètre","320 mm"],["Fixation","5 points"],["Position","Essieu avant"]]},
  "PX-228": {usage:"Jante à cinq branches pour une configuration routière. Vérifiez le diamètre du pneu avant de comparer.", checks:[["Diamètre","18 pouces"],["Finition","Alliage satiné"],["Fixation","5 points"]]},
  "PX-680": {usage:"Poulie à six gorges pour l’entraînement des accessoires. Comparez le profil de la courroie et le diamètre.", checks:[["Diamètre","120 mm"],["Profil","6 gorges"],["Matière","Aluminium"]]},
  "PX-410": {usage:"Disque rainuré de grand diamètre dédié au montage fictif de l’Altair GT. Vérifiez la place disponible autour de l’étrier.", checks:[["Diamètre","350 mm"],["Fixation","5 points"],["Position","Essieu avant"]]},
  "PX-125": {usage:"Jante graphite à douze branches. Comparez-la à l’Étoile pour les deux montages possibles sur Nova RS.", checks:[["Diamètre","17 pouces"],["Finition","Graphite"],["Fixation","5 points"]]},
  "PX-702": {usage:"Poulie anodisée pour le profil de courroie de la Nova RS. Sa finition orange aide à repérer la référence.", checks:[["Diamètre","110 mm"],["Profil","5 gorges"],["Matière","Aluminium anodisé"]]},
};
const fits = (part: Part, car: string) => part[4].some(index => cars[index] === car);
const seq = (count:number) => Array.from({length:count},(_,i)=>i);
function Drawing({part,view=0,measure=false}:{part:Part;view?:number;measure?:boolean}) {
  const id = useId();
  const metal = "url(#"+id+")";
  const hub = "url(#"+id+"h)";
  const wheel = part[2]==="Roues";
  const pulley = part[2]==="Transmission";
  const spokes = wheel ? part===parts[1]?5:12 : 6;
  return <svg viewBox="-250 -250 500 500" aria-hidden="true">
    <defs>
      <linearGradient id={id} x1="0" x2=".95" y1=".1" y2=".8">
        {["#353940","#e6e9eb","#72767d","#a7aeb7","#474a4f","#e1e4e6","#85868b"].map((c,i)=><stop key={c} offset={i/6} stopColor={c}/>)}
      </linearGradient>
      <linearGradient id={id+"h"} x1="0" x2=".22" y2=".95">
        {["#12161c","#6b7177","#252a32","#0a0c12","#84868a","#191a1d"].map((c,i)=><stop key={c} offset={i/5} stopColor={c}/>)}
      </linearGradient>
    </defs>
    <g transform={["rotate(24) scale(.73 1)","translate(-14 0)","translate(60 30) scale(1.7)"][view]}>
      <g transform="translate(-19 0)">
        {seq(12).map(i=><circle key={i} cx={view===1?33:i*3} r="210" fill={hub} stroke="#ffffff55" strokeWidth=".6"/>)}
        <g transform="translate(33 0)">
          <circle r="210" fill={metal} stroke="white" strokeWidth="1.5"/>
          {seq(48).map(i=><circle key={i} r={209-i*2.15} fill="none" stroke={i%3?"#20232744":"#ffffff55"} strokeWidth=".85"/>)}
          {wheel || pulley ? <>
            <circle r={wheel?193:168} fill={hub} stroke="#141619" strokeWidth="8"/>
            <circle r={wheel?175:150} fill="#111318"/>
            {seq(spokes).map(i=><g key={i} transform={"rotate("+360*i/spokes+")"}>
              <path d="M-25 -45L-11 -196H18L23 -45Z" fill={pulley&&part===parts[5]?"#ed5124":metal}/>
              <path d="M-13 -50L-4 -182H8L12 -50Z" fill={hub}/>
            </g>)}
          </> : seq(20).map(i=><g key={i} transform={"rotate("+i*18+")"}>
            {part===parts[3]?<path d="M0 -198Q-14 -144 -36 -116" fill="none" stroke="#181a1b" strokeWidth="5"/>:
            seq(5).map(j=><circle key={j} cy={-194+j*17} cx={-j*j*2.1} r="4.3" stroke="#e9e9e9" strokeWidth=".6" fill="#141619"/>)}
          </g>)}
          <circle r={wheel?72:100} fill={hub} stroke="#ddd" strokeWidth="2"/>
          <circle cx="10" r={wheel?63:92} fill={metal} stroke="#303239" strokeWidth="2"/>
          <g transform="translate(10 0)">
            {seq(5).map(i=><circle key={i} transform={"rotate("+i*72+")"} cy={wheel?-46:-68} r="10" fill="#16181c" stroke="#eaeaea" strokeWidth="1.7"/>)}
            <circle r={wheel?28:40} fill={hub} stroke="#e5e5e5" strokeWidth="2"/>
            <circle r="21" fill="#141518"/>
          </g>
        </g>
      </g>
    </g>
    {measure && <g className={a.measure}>
      <path d="M-210 0V-230M210 0V-230M-210 -222H210M-199 -228L-210 -222L-199 -216M199 -228L210 -222L199 -216M10 -68L133 -116H240" stroke="#ff9068" strokeWidth="2" fill="none"/>
      <circle cx="10" cy="-68" r="13" stroke="#ff9068" strokeWidth="3" fill="none"/>
      <rect x="-63" y="-240" width="126" height="32" fill="#17191b"/>
      <text x="0" y="-217" textAnchor="middle">Ø 320 mm</text>
      <rect x="129" y="-148" width="111" height="31" fill="#17191b"/>
      <text x="184" y="-126" textAnchor="middle">5 points</text>
    </g>}
  </svg>;
}

export default function Auto(){
  const bag=useBasket();
  const [car,setCar]=useState("");
  const [category,setCategory]=useState("");
  const [query,search]=useState("");
  const [part,setPart]=useState<Part>(parts[0]);
  const [view,setView]=useState(0);
  const [measure,setMeasure]=useState(false);
  const [sort,setSort]=useState("category");
  const rotorFits=fits(parts[0],car);
  const items=parts.filter(p=>(!car||fits(p,car))&&(!category||p[2]===category)&&(p[0]+" "+p[1]).toLowerCase().includes(query.trim().toLowerCase()));
  if (sort === "price") items.sort((first, second) => first[3] - second[3]);
  const alternate = parts.find(candidate => candidate !== part && candidate[2] === part[2]);
  const fiche = workshop[part[0]];
  const incompatible = Boolean(car && !fits(part,car));
  function show(p:Part){setPart(p);setView(0);}
  return <div className={a.auto}>
    <nav aria-label="Navigation Pistonelle">
      <Link href="/demo/pistonelle" className={a.logo}><i/>PISTONELLE</Link>
      <a href="#pieces">Catalogue</a><button onClick={bag.open}>Panier [{bag.count}]</button>
    </nav>
    <div className={a.hero}>
      <div>
        <Link href="/realisations/pistonelle" className={a.back}>Concept fictif KORIX · Retour au projet ↗</Link>
        <h1>À la pièce<br/>près.</h1>
        <p>Freinage, transmission et roues pour trois véhicules fictifs.</p>
        <label className={a.quick}>Mon garage
          <select value={car} onChange={event => setCar(event.target.value)}>
            <option value="">Tous les véhicules</option>
            {cars.map(model => <option key={model}>{model}</option>)}
          </select>
        </label>
        <div className={a.fit} aria-live="polite">
          {car && "PX-480 · " + (rotorFits ? "Compatible avec " : "Incompatible avec ") + car + " (simulation)"}
        </div>
        <a href="#pieces" className={a.cta}>{car ? "Pièces pour " + car : "Trouver une pièce"} <span>↘</span></a>
      </div>
      <div className={a.plan}>
        <button type="button" className={a.inspect} aria-pressed={measure} onClick={()=>setMeasure(!measure)}>
          <Drawing part={parts[0]} view={measure?1:0} measure={measure}/>
          <span>Vue cotée</span>
        </button>
        <a href="#fiche" onClick={()=>show(parts[0])}>PX-480 / Disque ventilé ↗</a>
      </div>
    </div>
    <section id="pieces">
      <h2>Catalogue</h2>
      <p>Véhicules, compatibilités et prix fictifs. Ne pas utiliser pour un montage réel.</p>
      <div className={a.tools}>
        <label>Véhicule<select value={car} onChange={e=>setCar(e.target.value)}><option value="">Tous les véhicules</option>{cars.map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Catégorie<select value={category} onChange={e=>setCategory(e.target.value)}><option value="">Toutes les pièces</option>{["Freinage","Roues","Transmission"].map(x=><option key={x}>{x}</option>)}</select></label>
        <label>Recherche<input type="search" placeholder="Nom ou référence" value={query} onChange={e=>search(e.target.value)}/></label>
        <label>Trier<select value={sort} onChange={event=>setSort(event.target.value)}><option value="category">Ordre du catalogue</option><option value="price">Prix croissant</option></select></label>
      </div>
      <p role="status">{items.length} référence{items.length > 1 ? "s" : ""}</p>
      {!items.length&&<button className={a.cta} onClick={()=>{setCar("");setCategory("");search("");}}>Effacer les filtres</button>}
      <div className={a.catalog}>{items.map(p=><a href="#fiche" key={p[0]} onClick={()=>show(p)}><Drawing part={p}/><div><small>{p[0]}</small><strong>{p[1]}</strong><span className={a.partSpec}>{p[5]}</span></div><b className={a.partPrice}>{p[3]} €</b></a>)}</div>
    </section>
    <section className={a.details} id="fiche">
      <div className={a.plate}><Drawing view={view} part={part}/><div role="group" aria-label="Vues de la pièce">{["Perspective","Face","Détail"].map((v,i)=><button key={v} onClick={()=>setView(i)} aria-pressed={i===view}>{v}</button>)}</div></div>
      <div className={a.specimen}>
        <small>{part[0]} / {part[2]}</small><h2>{part[1]}</h2><p>{fiche.usage}</p>
        <dl aria-label="Caractéristiques de la pièce">{fiche.checks.map(([label,value])=><div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
        <fieldset className={a.garage}>
          <legend>Vérifier le montage fictif</legend>
          {cars.map(model=><button type="button" key={model} aria-pressed={model===car} onClick={()=>setCar(model===car?"":model)}>{model}<span>{fits(part,model)?"Compatible":"Incompatible"}</span></button>)}
        </fieldset>
        <div aria-live="polite">
          {incompatible ? <p>Cette pièce n’est pas compatible avec {car}. Consultez les références compatibles dans le catalogue.</p> : <button className={a.cta} onClick={()=>bag.add(part[1],part[3])}>Ajouter au panier · {part[3]} €</button>}
        </div>
        {alternate && <details className={a.compare}>
          <summary>Comparer avec {alternate[0]}</summary>
          <dl aria-label="Comparaison des deux références">
            {[part,alternate].map(candidate=><div key={candidate[0]}><dt>{candidate[0]} · {candidate[1]}</dt><dd>{candidate[5]}<br/>{candidate[3]} €</dd></div>)}
          </dl>
          <button type="button" onClick={()=>show(alternate)}>Examiner {alternate[0]}</button>
        </details>}
        <a href="#pieces">Retour au catalogue ↑</a>
      </div>
    </section>
    {bag.panel}
  </div>;
}

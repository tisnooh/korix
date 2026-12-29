"use client";

import { useId, useState } from "react";
import Link from "next/link";
import { useBasket } from "./Basket";
import p from "./Parfum.module.css";

const notes = [
 {name:"Santal fauve",family:"Bois",tint:"#ed8a38",story:"Le bois chaud d’une armoire ancienne, le cuir d’un carnet. Un santal crémeux que réveille le poivre.",accord:["Poivre rose","Santal","Cuir blond"],price:85},
 {name:"Rose de minuit",family:"Fleurs",tint:"#cf4a61",story:"Une rose sombre sous la pluie. Les notes acidulées du cassis laissent place au velours du patchouli.",accord:["Cassis","Rose de mai","Patchouli"],price:92},
 {name:"Oranger amer",family:"Fleurs",tint:"#ddae50",story:"Une branche d’oranger froissée entre les mains. Du zeste à la fleur, une amertume qui s’adoucit.",accord:["Petit grain","Néroli","Musc blanc"],price:88},
 {name:"Pin de brume",family:"Bois",tint:"#79a595",story:"À la lisière du bois, la résine des aiguilles se mêle à l’odeur de la mousse humide.",accord:["Genévrier","Pin maritime","Mousse"],price:79},
 {name:"Violette d’encre",family:"Fleurs",tint:"#695bb0",story:"Dans un carnet noir, des feuilles de violette écrasées. L’iris et le thé donnent au parfum la douceur d’un papier buvard.",accord:["Feuille de violette","Iris","Thé noir"],price:95},
 {name:"Cèdre salin",family:"Bois",tint:"#72a9c1",story:"Du bois sec sur un quai au soleil. Une ouverture vive laisse place au cèdre puis à une pointe de sel.",accord:["Bergamote","Cèdre","Sel marin"],price:90}
];

const formats = [{volume:30,extra:0},{volume:50,extra:34},{volume:100,extra:87}];
const profiles = [
  "Chaleureux et épicé, le santal reste doux grâce à ses facettes crémeuses.",
  "Floral sombre, avec un départ fruité puis un fond terreux.",
  "Floral vif, du zeste vert au néroli, avec un fond de musc doux.",
  "Boisé frais, dominé par la résine puis la mousse.",
  "Floral poudré, avec des feuilles vertes et une finale de thé.",
  "Boisé sec et lumineux, avec une impression d’air marin.",
];
const samplesPrice = 24;
function Bottle({index}:{index:number}) {
  const id=useId();
  const {name,tint}=notes[index];
  const paint=(key:string)=>"url(#"+id+key+")";
  return <svg viewBox="0 0 480 530" aria-hidden="true">
    <defs>
      <radialGradient id={id+"glow"}><stop stopColor={tint}/><stop offset="1" stopColor={tint} stopOpacity="0"/></radialGradient>
      <linearGradient id={id+"glass"}>
        {["#170c09","#d8b287","#ffefc0","#381d0a","#754622","#120605","#36130b","#160804","#ffdfb8","#2b1003"].map((color,i)=><stop key={color} offset={[0,.025,.04,.06,.12,.43,.75,.93,.97,1][i]} stopColor={color}/>)}
      </linearGradient>
      <linearGradient id={id+"lid"}>
        {["#0c0504","#69442a","#130909","#000","#27110b","#9a7756","#080402"].map((color,i)=><stop key={color} offset={i/6} stopColor={color}/>)}
      </linearGradient>
    </defs>
    <ellipse cx="240" cy="270" rx="240" ry="250" fill={paint("glow")} opacity=".76"/>
    <ellipse cx="240" cy="462" rx="220" ry="28" fill={paint("glow")}/>
    <ellipse cx="240" cy="460" rx="155" ry="9" fill="#190c09"/>
    <g>
      <path d="M206 119h68v26c0 34 95 14 95 77v198q0 42-38 42H149q-38 0-38-42V222c0-63 95-43 95-77Z" fill={paint("glass")} stroke="#fddaa9" strokeWidth="1.5"/>
      <rect x="126" y="214" width="228" height="230" rx="27" fill={tint} opacity=".53"/>
      <rect x="126" y="214" width="228" height="230" rx="27" fill={paint("glow")}/>
      <ellipse cx="240" cy="220" rx="104" ry="5" fill="#ffffff38"/>
      <path d="M152 193Q241 165 331 193M144 444Q240 462 336 444" stroke="#fff1ce" strokeWidth="3" fill="none"/>
      {Array.from({length:34},(_,i)=><path key={i} d={"M"+(125+i*7)+" 208v225"} stroke="#ffedc7" opacity=".17" strokeWidth="2"/>)}
      <rect x="193" y="114" width="94" height="35" rx="3" fill={paint("glass")} stroke="#e9b05f"/>
      <rect x="157" y="52" width="166" height="79" rx="19" fill={paint("lid")} stroke="#ae8959"/>
      <ellipse cx="240" cy="60" rx="77" ry="8" fill="#1c110b" stroke="#c49b71"/>
      <rect x="143" y="259" width="194" height="123" fill="#220f0b" stroke="#ffdd99"/>
      <g textAnchor="middle" fill="#ffddad" fontFamily="Georgia">
        <text x="240" y="297" fontSize="18" letterSpacing="2">BRUME D’OR</text>
        <text x="240" y="331" fontSize="21" fontStyle="italic">{name}</text>
        <text x="240" y="360" fontSize="10" letterSpacing="2">EAU DE PARFUM</text>
      </g>
    </g>
  </svg>;
}

export default function Parfum(){
  const [index,show]=useState(0);
  const [family,filter]=useState("Tout");
  const [volume,choose]=useState(30);
  const [samples,setSamples]=useState<number[]>([]);
  function toggleSample(choice:number) {
    setSamples(selected=>selected.includes(choice) ? selected.filter(value=>value!==choice) : selected.length<3 ? [...selected,choice] : selected);
  }
  const bag=useBasket();
  const scent=notes[index];
  const pair=notes.findIndex((n,i)=>n.family===scent.family&&i!==index);
  const price=scent.price+(formats.find(format=>format.volume===volume)?.extra ?? 0);
  function open(i:number){show(i);choose(30);}
  return <div className={p.maison}>
    <nav aria-label="Navigation Brume d’Or">
      <a href="#collection">Les parfums</a>
      <Link href="/demo/brumeor" className={p.mark}>Brume d’Or</Link>
      <button onClick={bag.open}>Panier ({bag.count})</button>
    </nav>
    <div className={p.stage}>
      <Link href="/realisations/brumeor" className={p.back}>Concept fictif KORIX · Retour au projet ↗</Link>
      <h1>{scent.name}</h1>
      <div className={p.still} key={index}><Bottle index={index}/></div>
      <div className={p.arrows}><button aria-label="Parfum précédent" onClick={()=>open((index+notes.length-1)%notes.length)}>←</button> {index+1} / {notes.length} <button aria-label="Parfum suivant" onClick={()=>open((index+1)%notes.length)}>→</button></div>
      <div className={p.words}><p>{scent.story}</p><a href="#accord">Découvrir le parfum ↓</a></div>
    </div>
    <section className={p.range} id="collection">
      <h2>Les collections</h2>
      {["Tout","Fleurs","Bois"].map(line=><button key={line} aria-pressed={family===line} onClick={()=>filter(line)}>{line}</button>)}
      <div>{notes.map((n,i)=>family==="Tout"||n.family===family?<a key={n.name} href="#accord" onClick={()=>open(i)}><Bottle index={i}/><strong>{n.name}</strong><span>{n.family}</span><br/>À partir de {n.price} €</a>:null)}</div>
    </section>
    <section id="accord" className={p.accord}>
      <Bottle index={index}/>
      <div><h2>{scent.name}</h2><p>{scent.story}</p>
        <dl>{scent.accord.map((value,i)=><div key={value}><dt>{["Tête","Cœur","Fond"][i]}</dt><dd>{value}</dd></div>)}</dl>
        <p className={p.profile}>{profiles[index]}</p>
        <fieldset className={p.formats}>
          <legend>Contenance et prix</legend>
          {formats.map(format=><button key={format.volume} onClick={()=>choose(format.volume)} aria-pressed={volume===format.volume}>
            <span>{format.volume} ml</span><small>{scent.price+format.extra} €</small>
          </button>)}
        </fieldset>
        <button className={p.order} onClick={()=>bag.add(scent.name+" · "+volume+" ml",price)}>Ajouter au panier — {price} €</button>
        <p>Dans la même famille olfactive</p>
        <a href="#accord" onClick={()=>open(pair)}>{notes[pair].name} ↗</a>
        <a className={p.sampleLink} href="#coffret">Composer un coffret découverte</a>
      </div>
    </section>
    <section className={p.discovery} id="coffret">
      <div className={p.boxIntro}>
        <h2>Coffret découverte</h2>
        <p>Choisissez trois parfums en échantillons de 2 ml. Le coffret coûte {samplesPrice} € dans cette boutique de démonstration.</p>
      </div>
      <fieldset>
        <legend>Composer le coffret</legend>
        {notes.map((item,choice)=><label key={item.name} className={p.pick}>
          <input type="checkbox" checked={samples.includes(choice)} onChange={()=>toggleSample(choice)} disabled={samples.length===3&&!samples.includes(choice)}/>
          <i style={{background:item.tint}} aria-hidden="true"/>
          <span>{item.name}<small>{item.accord[1]}</small></span>
        </label>)}
      </fieldset>
      <div className={p.boxFooter}>
        <p aria-live="polite">{samples.length} parfum{samples.length!==1?"s":""} sur 3</p>
        <button type="button" className={p.boxOrder} disabled={samples.length!==3}
          onClick={()=>bag.add("Coffret découverte · "+samples.map(selected=>notes[selected].name).join(" / "),samplesPrice)}>Ajouter le coffret au panier</button>
      </div>
    </section>
    {bag.panel}
  </div>;
}

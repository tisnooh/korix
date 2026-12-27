"use client";

import { SimulationForm } from "../SimulationForm";

/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent } from "react";
import Link from "next/link";
import Compare from "./Compare";
import s from "./Hotel.module.css";

const photos = [
  ["1507525428034-b723cf961d3e", "L’aube sur la plage de l’anse"],
  ["1540541338287-41700207dee6", "Les bassins au-dessus de la mer"],
  ["1566073771259-6a8506099945", "La terrasse et ses transats au soleil couchant"],
  ["1611892440504-42a792e24d32", "La chambre Jardin et ses boiseries"],
  ["1578683010236-d716f9a3f461", "La suite Horizon et son salon ouvert sur la terrasse"],
];
const rooms = [
  { title: "Chambre Jardin", rate: 185, capacity: 2, description: "Un lit double sous le ventilateur, des boiseries sombres et une terrasse à l’ombre des feuilles. 28 m²." },
  { title: "Suite Horizon", rate: 315, capacity: 3, description: "Un salon pour les heures chaudes et de grandes baies ouvertes sur le large. Lit double et lit d’appoint. 54 m²." },
];
function Photo({ index, priority = false }: { index: number; priority?: boolean }) {
  const [id, alt] = photos[index];
  return <img src={"/assets/demos/refontes/" + id + ".webp"} alt={alt} loading={priority ? "eager" : "lazy"} fetchPriority={priority ? "high" : "auto"} />;
}

type Stay = { dates: string; nights: number; guests: number; room: number };

function Booking({ initialRoom }: { initialRoom: number }) {
  const [error, setError] = useState("");
  const [stay, setStay] = useState<Stay>();
  const [confirmed, setConfirmed] = useState(false);

  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const arrival = String(data.get("from"));
    const departure = String(data.get("to"));
    const nights = (Date.parse(departure) - Date.parse(arrival)) / 86400000;
    const guests = Number(data.get("guests"));
    const room = Number(data.get("room"));
    const today = new Date();
    today.setHours(0,0,0,0);
    if (new Date(arrival + "T00:00:00") < today) return setError("Choisissez une arrivée aujourd’hui ou plus tard.");
    if (!Number.isInteger(nights) || nights < 1 || nights > 30) return setError("Choisissez un départ après votre arrivée, pour 1 à 30 nuits.");
    if (guests > rooms[room].capacity) return setError("La chambre Jardin accueille deux personnes au maximum. Choisissez la suite Horizon.");
    setError("");
    const dates = [arrival,departure].map(date => date.split("-").reverse().join("/")).join(" au ");
    setStay({ dates, nights, guests, room });
  }

  return <section id="sejour" className={s.booking}>
    <h2>Votre séjour</h2>
    <p>Tarifs et disponibilités fictifs. Aucun paiement, aucune réservation réelle.</p>
    <SimulationForm hidden={!!stay} onSubmit={check}>
      <label>Arrivée<input type="date" name="from" required /></label>
      <label>Départ<input type="date" name="to" required /></label>
      <label>Voyageurs<select name="guests" defaultValue="2"><option>1</option><option>2</option><option>3</option></select></label>
      <label>Hébergement<select name="room" defaultValue={initialRoom}>{rooms.map(({ title }, i) => <option key={title} value={i}>{title}</option>)}</select></label>
      {error && <p role="alert">{error}</p>}
      <button>Vérifier la disponibilité</button>
    </SimulationForm>
    {stay && <div role="status">
      <h3>{confirmed ? "Réservation simulée" : "Disponible en démonstration"}</h3>
      <p>{rooms[stay.room].title} · Du {stay.dates} · {stay.guests} pers.</p>
      <p>{stay.nights} × {rooms[stay.room].rate} € = {stay.nights * rooms[stay.room].rate} €</p>
      {!confirmed && <button onClick={() => setConfirmed(true)}>Simuler la réservation</button>}
      <button onClick={() => {setStay(undefined);setConfirmed(false);}}>{confirmed ? "Recommencer" : "Modifier le séjour"}</button>
    </div>}
  </section>;
}

export default function Hotel({ before }: { before: boolean }) {
  const [current, setCurrent] = useState(1);
  const [selection, setSelection] = useState({room:0, key:0});
  return <div className={before ? s.old : s.site}>
    <Compare before={before} site="ansebrune"/>
    <div className={s.wrap}>
      <header id="maison">
        {!before && <div className={s.beach}><Photo index={2} priority/></div>}
        <nav aria-label="Navigation Anse Brune">
          <a href="#chambres">Chambres</a><a href="#escale">La maison</a>
          <a href="#album">Galerie</a><a href="#sejour">Réserver</a>
        </nav>
        <div className={s.mast}>
          <img width="80" height="80" src="/assets/demos/ansebrune.svg" alt="" />
          <h1>Anse Brune</h1>
          <p>Hôtel de plage · Baie des Alizés</p>
        </div>
        {before ? <div className={s.intro}><Photo index={2} priority/><h2>Bienvenue à l’hôtel Anse Brune</h2><p>Notre établissement vous accueille en bord de mer. Découvrez nos chambres et les services de l’hôtel.</p><a href="#sejour">Consulter les disponibilités</a></div> :
          <a className={s.discover} href="#escale">Une journée ici ↓</a>}
      </header>
      <section id="escale" className={s.journal}>
        <Photo index={0}/>
        <div><h2>À l’heure de l’île</h2><p>Au bord de la baie, la maison tourne autour d’un long bassin. Le matin, on traverse la terrasse pieds nus pour prendre le premier café.</p>
          <dl><dt>7 h – 11 h</dt><dd>Petit-déjeuner sous la paillote</dd><dt>9 h – 18 h</dt><dd>Prêt de kayaks sur la plage</dd><dt>19 h – 22 h</dt><dd>Table de la maison sur réservation</dd></dl>
        </div>
      </section>
      <section className={s.rooms} id="chambres"><h2>Chambres &amp; suites</h2>
        <div>{rooms.map((room,i)=><article key={room.title}><Photo index={i+3}/><h3>{room.title}</h3>
          <p>{room.description}</p><p>{room.capacity} pers. maximum · {room.rate} € la nuit</p>
          <a href="#sejour" onClick={()=>setSelection({room:i,key:selection.key+1})}>Choisir {i ? "la suite" : "la chambre"} ↗</a>
        </article>)}</div>
      </section>
      <section id="album" className={s.album} aria-label="Galerie de l’hôtel">
        <Photo index={current} key={current}/>
        <div><button aria-label="Photo précédente" onClick={()=>setCurrent((current+photos.length-1)%photos.length)}>←</button>
          <span aria-live="polite">{current+1} / {photos.length} · {photos[current][1]}</span>
          <button aria-label="Photo suivante" onClick={()=>setCurrent((current+1)%photos.length)}>→</button></div>
      </section>
      <Booking key={selection.key} initialRoom={selection.room}/>
      <footer><a href="#maison">Anse Brune ↑</a><Link href="/realisations">Concept fictif de KORIX</Link></footer>
    </div>
  </div>;
}

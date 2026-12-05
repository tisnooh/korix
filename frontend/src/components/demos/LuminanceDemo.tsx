"use client";

/* eslint-disable @next/next/no-img-element -- Local photographic assets in an isolated portfolio demo. */
import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import styles from "./LuminanceDemo.module.css";

const base = "/demo/aurora-luminance";
const photos = {
  hero: "/assets/demos/photo-1540555700478-4be289fbecef.webp",
  face: "/assets/demos/photo-1570172619644-dfd03ed5d881.webp",
  detail: "/assets/demos/photo-1608571423902-eed4a5ad8108.webp",
  ritual: "/assets/demos/photo-1519823551278-64ac92734fb1.webp",
};
const treatments = [
  { name: "Soin visage essentiel", family: "Visage", duration: "45 min", price: "65 €", text: "Un nettoyage, une exfoliation douce et un masque pour une parenthèse consacrée au visage." },
  { name: "Rituel visage complet", family: "Visage", duration: "75 min", price: "95 €", text: "Un soin plus long, avec un modelage du visage et un masque, pour prendre le temps de chaque étape." },
  { name: "Modelage du corps", family: "Corps", duration: "60 min", price: "85 €", text: "Un modelage de bien-être et un rythme choisi avec vous. Une prestation esthétique, sans finalité thérapeutique." },
  { name: "Gommage & enveloppement", family: "Corps", duration: "60 min", price: "80 €", text: "Une exfoliation corporelle suivie d’un enveloppement et d’un temps de repos." },
  { name: "Beauté des mains", family: "Mains", duration: "40 min", price: "40 €", text: "Mise en forme, soin des cuticules et hydratation des mains, avec une finition naturelle." },
  { name: "Rituel signature", family: "Rituels", duration: "105 min", price: "135 €", text: "Un modelage du corps et un soin du visage réunis dans un même rendez-vous." },
];

function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");
  const [error, setError] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Europe/Paris" });
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const date = String(new FormData(form).get("date") || "");
    if (!selectedTime) { setError("Choisissez un horaire de démonstration."); return; }
    if (date < today) { setError("Choisissez aujourd’hui ou une date future."); return; }
    setError(""); setSubmitted(true);
    requestAnimationFrame(() => statusRef.current?.focus());
  }
  return <section className={styles.booking}>
    <div><p className={styles.eyebrow}>Votre parenthèse</p><h1>Choisir votre soin.</h1><p>Sélectionnez une prestation, une date et un horaire pour essayer le parcours de réservation.</p><div className={styles.note}><strong>Vous êtes dans une démonstration.</strong><p>Aucun institut ne recevra ces informations. Aucun rendez-vous ne sera créé et aucun paiement ne sera demandé.</p></div><img src={photos.detail} alt="Flacons et accessoires de soin disposés sur une surface claire" width={900} height={700} /></div>
    {submitted ? <div ref={statusRef} className={styles.confirmation} role="status" tabIndex={-1}><span aria-hidden="true">✓</span><h2>Simulation terminée.</h2><p>Votre parcours de réservation a été testé. Aucun rendez-vous réel n’a été enregistré et vos coordonnées n’ont pas été envoyées.</p><button className={styles.button} onClick={() => { setSubmitted(false); setSelectedTime(""); }}>Essayer un autre soin</button></div> : <form onSubmit={submit} className={styles.form}>
      <label>Soin souhaité<select name="soin" required defaultValue=""><option value="" disabled>Choisir une prestation</option>{treatments.map(item => <option key={item.name} value={item.name}>{item.name} — {item.duration}</option>)}</select></label>
      <label>Date souhaitée<input type="date" name="date" min={today} required /></label>
      <fieldset><legend>Horaire de démonstration</legend><div className={styles.slots}>{["10:00", "11:30", "14:00", "15:30", "17:00"].map(time => <label key={time} className={selectedTime === time ? styles.selectedSlot : ""}><input type="radio" name="horaire" value={time} checked={selectedTime === time} onChange={() => { setSelectedTime(time); setError(""); }} required /><span>{time}</span></label>)}</div></fieldset>
      <label>Nom pour la simulation<input name="name" autoComplete="off" required minLength={2} maxLength={80} /></label>
      <label>E-mail pour la simulation<input name="email" type="email" autoComplete="off" required maxLength={160} /></label>
      <p className={styles.small}>Utilisez des coordonnées fictives. Les champs restent dans cette page et ne sont pas transmis.</p>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <button className={styles.button} type="submit">Simuler mon rendez-vous <span aria-hidden="true">↗</span></button>
    </form>}
  </section>;
}

export default function LuminanceDemo({ section }: { section: string }) {
  const [category, setCategory] = useState("Tous");
  return <div className={styles.site}>
    <div className={styles.demoBar}><span>Concept fictif KORIX · Réservations simulées</span><Link href="/realisations/beaute-aurora-luminance">Revenir à Korix <span aria-hidden="true">↗</span></Link></div>
    <header className={styles.header}><Link className={styles.brand} href={base} aria-label="Aurora Luminance — Accueil"><span>Aurora</span><small>Luminance</small></Link><nav aria-label="Navigation Aurora Luminance">{[["", "Accueil"], ["soins", "Les soins"], ["institut", "L’institut"], ["rendez-vous", "Rendez-vous"]].map(([path, label]) => <Link key={path} href={`${base}${path ? `/${path}` : ""}`} aria-current={section === path ? "page" : undefined}>{label}</Link>)}</nav></header>
    {section === "rendez-vous" ? <Booking /> : section === "soins" ? <>
      <div className={styles.pageTitle}><p className={styles.eyebrow}>La carte des soins</p><h1>Du temps pour votre peau.</h1><p>Visage, corps et mains : choisissez votre prestation et la durée qui vous convient.</p><p className={styles.small}>Carte fictive : tarifs et durées illustrent cette démonstration.</p></div>
      <section className={styles.catalog} aria-label="Carte des soins"><div className={styles.filters} aria-label="Filtrer les soins">{["Tous", "Visage", "Corps", "Mains", "Rituels"].map(item => <button key={item} aria-pressed={category === item} onClick={() => setCategory(item)}>{item}</button>)}</div><div className={styles.treatmentList}>{treatments.filter(item => category === "Tous" || item.family === category).map(item => <article key={item.name}><div><span className={styles.eyebrow}>{item.family} · {item.duration}</span><h2>{item.name}</h2><p>{item.text}</p></div><div><span className={styles.price} data-assumed>{item.price}</span><Link href={`${base}/rendez-vous`}>Choisir ce soin <span aria-hidden="true">↗</span></Link></div></article>)}</div></section>
      <section className={styles.split}><div><h2>Avant chaque soin.</h2><p>Le parcours imaginé prévoit un échange sur vos préférences, la pression du modelage et les produits utilisés. Cette démo présente une activité fictive, sans conseil médical.</p><Link className={styles.textLink} href={`${base}/institut`}>Voir l’institut ↗</Link></div><img src={photos.face} alt="Application d’un soin esthétique du visage" width={900} height={1000} loading="lazy" /></section>
    </> : section === "institut" ? <>
      <div className={styles.pageTitle}><p className={styles.eyebrow}>L’institut</p><h1>Un lieu pensé pour le soin.</h1><p>Lumière naturelle, matières claires et cabines individuelles : découvrez l’univers imaginé pour Aurora Luminance.</p></div>
      <div className={styles.widePhoto}><img src={photos.hero} alt="Flacon de soin, serviettes et fleurs dans un espace de bien-être" width={1400} height={900} /></div>
      <section className={styles.split}><div><h2>Le déroulé d’un rendez-vous.</h2><ol className={styles.steps}><li><strong>L’accueil</strong><p>Un échange pour choisir le soin et comprendre vos préférences.</p></li><li><strong>Le soin</strong><p>Une cabine dédiée et le temps prévu pour la prestation choisie.</p></li><li><strong>La suite</strong><p>Un moment pour revenir sur le soin et poser vos questions.</p></li></ol></div><img src={photos.ritual} alt="Modelage de bien-être dans une cabine de soin" width={1200} height={1000} loading="lazy" /></section>
      <section className={styles.statement}><p>Un rendez-vous pour vous.</p><Link className={styles.button} href={`${base}/rendez-vous`}>Essayer la réservation ↗</Link></section>
    </> : <>
      <section className={styles.hero}><div className={styles.heroCopy}><p className={styles.eyebrow}>Institut de beauté & bien-être</p><h1>Votre institut<br />de beauté<br /><em>& bien-être.</em></h1><p>Soins du visage, modelages et rituels du corps. Une carte de six prestations pour trouver votre prochaine parenthèse.</p><Link className={styles.button} href={`${base}/soins`}>Voir les soins <span aria-hidden="true">↗</span></Link><small>Une expérience fictive imaginée par KORIX.</small></div><div className={styles.heroImage}><img src={photos.hero} alt="Flacon de soin, serviettes et fleurs dans un espace de bien-être" width={1400} height={1200} fetchPriority="high" /><span className={styles.photoMark} aria-hidden="true">A/L</span></div></section>
      <section className={styles.signature}><div className={styles.sectionHeading}><p className={styles.eyebrow}>La carte</p><h2>À chaque envie,<br />son soin.</h2><Link className={styles.textLink} href={`${base}/soins`}>Voir toute la carte ↗</Link></div><div className={styles.selection}>{[{title:"Le visage",text:"Nettoyer, hydrater, prendre le temps d’un modelage.",src:photos.face},{title:"Le corps",text:"Un gommage, un modelage ou un rituel complet.",src:photos.ritual}].map(item => <Link key={item.title} href={`${base}/soins`} className={styles.treatmentCard}><div><img src={item.src} alt={item.title === "Le visage" ? "Soin du visage appliqué au pinceau" : "Modelage du dos dans un espace de bien-être"} width={900} height={1000} loading="lazy" /></div><h3>{item.title}<span aria-hidden="true">↗</span></h3><p>{item.text}</p></Link>)}</div></section>
      <section className={styles.split}><div><p className={styles.eyebrow}>L’univers Aurora Luminance</p><h2>Les gestes,<br />les matières,<br />l’attention.</h2><p>Un institut imaginé autour de cabines individuelles et d’une carte lisible. Découvrez le lieu et le déroulé d’un rendez-vous.</p><Link className={styles.textLink} href={`${base}/institut`}>Voir l’institut ↗</Link></div><img src={photos.detail} alt="Huiles et accessoires de soin sur une surface de pierre" width={900} height={1000} loading="lazy" /></section>
      <section className={styles.statement}><p>Votre prochaine parenthèse<br />commence par un choix.</p><Link className={styles.button} href={`${base}/rendez-vous`}>Essayer la réservation ↗</Link><small>Aucune réservation réelle. Aucun paiement.</small></section>
    </>}
    <footer className={styles.footer}><Link href={base} className={styles.brand}><span>Aurora</span><small>Luminance</small></Link><div><p>Une démonstration de site d’institut de beauté.</p><p>Prestations, tarifs et lieu fictifs. Photographies via <a href="https://unsplash.com" target="_blank" rel="noreferrer">Unsplash</a>.</p></div><Link href="/contact">Créer mon site avec KORIX ↗</Link></footer>
  </div>;
}

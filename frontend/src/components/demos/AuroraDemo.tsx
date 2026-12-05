"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./AuroraDemo.module.css";

const root = "/demo/aurora";
const photos = {
  room: "/assets/demos/photo-1414235077428-338989a2e8c0.webp",
  plate: "/assets/demos/photo-1547592180-85f173990554.webp",
  table: "/assets/demos/photo-1517248135467-4c7edcad34c4.webp",
  cooking: "/assets/demos/photo-1556910103-1c02745aae4d.webp",
  dessert: "/assets/demos/photo-1488477181946-6428a0291777.webp",
};
const menu = [
  { title: "Pour commencer", items: [["Tomates anciennes", "Pêche blanche, huile de basilic, fleur de sel", "14"], ["Œuf parfait", "Crème de maïs, champignons et pain grillé", "15"], ["Crudo de daurade", "Agrumes, fenouil croquant et aneth", "18"]] },
  { title: "Au cœur de l’assiette", items: [["Risotto du jardin", "Courgettes, petits pois, parmesan affiné", "26"], ["Lieu jaune rôti", "Purée de céleri, poireaux et beurre citronné", "32"], ["Volaille fermière", "Jus court au thym, pommes de terre confites", "29"]] },
  { title: "Une dernière douceur", items: [["Fraises & verveine", "Crème légère, sablé aux amandes", "12"], ["Chocolat intense", "Ganache fondante et glace à la vanille", "13"], ["Fromages de saison", "Sélection illustrative, pain aux noix", "14"]] },
];

function Booking() {
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");
  const today = new Date();
  const minDate = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (String(data.get("date")) < minDate) { setError("Choisissez aujourd’hui ou une date à venir."); return; }
    setError("");
    setSubmitted(true);
  }
  if (submitted) return <div className={styles.confirmation} role="status"><span className={styles.kicker}>Démonstration terminée</span><h2>Votre table imaginaire vous attend.</h2><p>Le parcours a été simulé avec succès. Aucune réservation n’a été créée et aucune donnée n’a été envoyée.</p><button className={styles.button} onClick={() => setSubmitted(false)}>Recommencer la simulation</button></div>;
  return <form className={styles.form} onSubmit={submit}>
    <div className={styles.formRow}><label>Votre nom<input name="name" autoComplete="name" required maxLength={100} placeholder="Camille Martin" /></label><label>Votre e-mail<input name="email" type="email" autoComplete="email" required placeholder="camille@example.com" /></label></div>
    <div className={styles.formRow}><label>Date souhaitée<input type="date" name="date" min={minDate} required /></label><label>Nombre de personnes<select name="guests" defaultValue="2"><option value="1">1 personne</option><option value="2">2 personnes</option><option value="3">3 personnes</option><option value="4">4 personnes</option><option value="5">5 personnes</option><option value="6">6 personnes</option></select></label></div>
    <label>Service<select name="service" defaultValue="" required><option value="" disabled>Choisir un horaire</option><option>Déjeuner · 12 h 30</option><option>Déjeuner · 13 h 30</option><option>Dîner · 19 h 30</option><option>Dîner · 20 h 30</option></select></label>
    <label>Un mot pour la maison <span>(facultatif)</span><textarea name="message" rows={3} maxLength={500} placeholder="Une occasion particulière, une préférence…" /></label>
    <label className={styles.check}><input type="checkbox" required />Je comprends qu’il s’agit d’une simulation sans réservation réelle.</label>
    {error && <p role="alert" className={styles.error}>{error}</p>}
    <button className={styles.button} type="submit">Simuler ma réservation <span aria-hidden="true">↗</span></button>
    <p className={styles.formNote}>Ces informations restent dans cette page. Aucun envoi, aucun paiement.</p>
  </form>;
}

export default function AuroraDemo({ section }: { section: string }) {
  const nav = [["", "Accueil"], ["carte", "La carte"], ["maison", "La maison"], ["reservation", "Réserver"]];
  return <div className={styles.site}>
    <div className={styles.demoStrip}><span>Concept fictif — aucune réservation réelle</span><Link href="/realisations/restaurant-aurora">Retour au projet KORIX ↗</Link></div>
    <header className={styles.header}><Link href={root} className={styles.logo} aria-label="Aurora — accueil">aurora<span>LA TABLE DES SAISONS</span></Link><nav aria-label="Navigation Aurora">{nav.map(([slug, label]) => <Link key={slug} href={`${root}${slug ? `/${slug}` : ""}`} aria-current={section === slug ? "page" : undefined} className={slug === "reservation" ? styles.navBooking : undefined}>{label}</Link>)}</nav></header>

    {section === "" && <>
      <section className={styles.hero}><img src={photos.room} alt="Salle de restaurant chaleureuse et table dressée" fetchPriority="high" /><div className={styles.heroContent}><p className={styles.kicker}>Restaurant de saison · concept Aurora</p><h1>Les beaux jours<br />se savourent.</h1><p>Une cuisine vivante, une table généreuse.<br />Et le plaisir de prendre son temps.</p><Link className={styles.lightButton} href={`${root}/reservation`}>Prendre place <span aria-hidden="true">↗</span></Link></div><div className={styles.heroBottom}><span>Le goût des choses simples.</span><span>LA TABLE · LE VIN · LES SAISONS</span></div></section>
      <section className={styles.story}><div><p className={styles.kicker}>Bienvenue à la maison</p><h2>De la saison.<br />Du goût.<br /><em>Du lien.</em></h2></div><div className={styles.storyCopy}><p>Chez Aurora, tout commence par une envie : celle de bien recevoir. Une belle tablée, des assiettes qui circulent et des conversations qui s’étirent.</p><p>Cette maison imaginée par KORIX raconte une cuisine française ouverte et spontanée. Le produit donne le ton. La saison écrit la suite.</p><Link className={styles.textLink} href={`${root}/maison`}>Découvrir notre esprit ↗</Link></div></section>
      <section className={styles.season}><div className={styles.imageFrame}><img src={photos.plate} loading="lazy" alt="Assiette colorée composée de légumes de saison" /></div><div className={styles.seasonCopy}><p className={styles.kicker}>Le jardin dans l’assiette</p><h2>Une carte courte.<br />De grandes envies.</h2><p>Des légumes au premier plan, des cuissons justes et quelques classiques que l’on aime retrouver. Notre carte illustrative célèbre une cuisine lisible, du premier au dernier coup de fourchette.</p><div className={styles.menuTeaser}><span>Menu découverte</span><strong>48 €</strong><small>Entrée, plat et dessert · tarif fictif</small></div><Link className={styles.button} href={`${root}/carte`}>Explorer la carte ↗</Link></div></section>
      <section className={styles.gather}><p className={styles.kicker}>Les meilleurs moments sont partagés</p><h2>On vous garde<br /><em>une place ?</em></h2><Link className={styles.lightButton} href={`${root}/reservation`}>Découvrir la réservation ↗</Link></section>
    </>}

    {section === "carte" && <>
      <section className={styles.pageIntro}><p className={styles.kicker}>Au fil des envies</p><h1>La saison<br /><em>à la carte.</em></h1><p>Une proposition de menu entièrement fictive, imaginée pour cette démonstration. Prix illustratifs, en euros.</p></section>
      <div className={styles.menuLayout}><div className={styles.menuPhoto}><img src={photos.plate} alt="Composition végétale et cuisine de saison" /><img src={photos.dessert} alt="Dessert aux fruits rouges et crème" loading="lazy" /></div><div className={styles.menuList}>{menu.map(category => <section key={category.title}><h2>{category.title}</h2>{category.items.map(([name, description, price]) => <div className={styles.dish} key={name}><div><h3>{name}</h3><p>{description}</p></div><span>{price} €</span></div>)}</section>)}<section className={styles.drinks}><h2>Pour accompagner</h2><p>Verre de vin de sélection · 7 €<br />Limonade artisanale · 6 €<br />Infusion du jardin · 5 €</p><p className={styles.formNote}>Menu et boissons fictifs. Pour un véritable restaurant, disponibilités et allergènes seraient confirmés par l’équipe avant commande.</p></section></div></div>
      <section className={styles.smallCta}><h2>L’envie de se retrouver.</h2><Link className={styles.button} href={`${root}/reservation`}>Choisir sa table ↗</Link></section>
    </>}

    {section === "maison" && <>
      <section className={styles.pageIntro}><p className={styles.kicker}>L’esprit Aurora</p><h1>Une table.<br /><em>Une maison.</em></h1><p>Un restaurant imaginaire, pensé autour d’une idée très simple : se sentir bien, et bien manger.</p></section>
      <div className={styles.widePhoto}><img src={photos.table} alt="Intérieur lumineux de restaurant avec tables en bois et plantes" /></div>
      <section className={styles.story}><div><p className={styles.kicker}>Notre intention</p><h2>Le plaisir<br />sans cérémonie.</h2></div><div className={styles.storyCopy}><p>Des matières naturelles, une lumière douce et une salle où l’on s’entend parler. Aurora imagine un accueil attentionné, sans formalité superflue.</p><p>À midi, une pause qui fait du bien. Le soir, le temps de goûter, d’échanger, de commander un dernier dessert à partager. Deux rythmes, une même générosité.</p></div></section>
      <section className={styles.season}><div className={styles.imageFrame}><img src={photos.cooking} alt="Préparation de légumes frais dans une cuisine" loading="lazy" /></div><div className={styles.seasonCopy}><p className={styles.kicker}>En cuisine</p><h2>Faire simple.<br /><em>Le faire bien.</em></h2><p>Notre ligne culinaire imaginaire privilégie les saisons, les textures et les associations évidentes. Une carte resserrée pour laisser les produits s’exprimer.</p><Link className={styles.textLink} href={`${root}/carte`}>Voir le menu illustratif ↗</Link></div></section>
    </>}

    {section === "reservation" && <section className={styles.bookingPage}><div className={styles.bookingIntro}><p className={styles.kicker}>Un moment à partager</p><h1>À votre<br /><em>table.</em></h1><p>Essayez notre parcours de réservation. Aurora est un restaurant fictif : aucune table ne sera réellement réservée.</p><img src={photos.table} alt="Tables accueillantes dans une salle de restaurant" /><div className={styles.hours}><h2>Les rendez-vous de la maison</h2><p>Du mardi au samedi<br />Déjeuner · 12 h — 14 h<br />Dîner · 19 h — 22 h</p><small>Horaires illustratifs du concept.</small></div></div><div className={styles.bookingForm}><p className={styles.kicker}>Réservation · simulation</p><Booking /></div></section>}

    <footer className={styles.footer}><Link href={root} className={styles.footerLogo}>aurora</Link><p>La table des saisons.<br />Un concept de restaurant imaginé par KORIX.</p><div><Link href={`${root}/carte`}>La carte</Link><Link href={`${root}/maison`}>La maison</Link><Link href={`${root}/reservation`}>Réservation simulée</Link></div><small>Photos d’illustration : Unsplash · Aucun établissement réel représenté.</small></footer>
  </div>;
}

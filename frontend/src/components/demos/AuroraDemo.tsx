"use client";

import { SimulationForm } from "./SimulationForm";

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
  { title: "Entrées", items: [["Tomates anciennes", "Pêche blanche, huile de basilic, fleur de sel", "14"], ["Œuf parfait", "Crème de maïs, champignons et pain grillé", "15"], ["Crudo de daurade", "Agrumes, fenouil croquant et aneth", "18"]] },
  { title: "Plats", items: [["Risotto du jardin", "Courgettes, petits pois, parmesan affiné", "26"], ["Lieu jaune rôti", "Purée de céleri, poireaux et beurre citronné", "32"], ["Volaille fermière", "Jus court au thym, pommes de terre confites", "29"]] },
  { title: "Desserts", items: [["Fraises & verveine", "Crème légère, sablé aux amandes", "12"], ["Chocolat intense", "Ganache fondante et glace à la vanille", "13"], ["Fromages de saison", "Sélection illustrative, pain aux noix", "14"]] },
];

const gallery = [
  [photos.table, "La salle avant le premier service"],
  ["/assets/demos/aurora-midi.webp", "Tomates anciennes, pêche blanche et huile de basilic"],
  [photos.cooking, "La mise en place en cuisine"],
  [photos.room, "À table, le premier plat"],
  [photos.dessert, "Un dessert aux fruits rouges"],
];

function Album() {
  const [index, setIndex] = useState(0);
  const [src, caption] = gallery[index];
  return (
    <figure className={styles.album}>
      <img key={src} src={src} alt={caption} />
      <figcaption>
        <button type="button" onClick={() => setIndex((index + gallery.length - 1) % gallery.length)} aria-label="Photo précédente">←</button>
        <span aria-live="polite">{index + 1} / {gallery.length} · {caption}</span>
        <button type="button" onClick={() => setIndex((index + 1) % gallery.length)} aria-label="Photo suivante">→</button>
      </figcaption>
    </figure>
  );
}

function MenuComposer() {
  const [choices, setChoices] = useState<Record<string, string>>({});
  const [service, setService] = useState("midi");
  const selectedDishes = menu.flatMap(category =>
    category.items.filter(([name]) => name === choices[category.title]),
  );
  const total = selectedDishes.reduce((sum, [, , price]) => sum + Number(price), 0);

  return (
    <section className={styles.composer} aria-labelledby="composer-title">
      <div className={styles.composerIntro}>
        <h2 id="composer-title">Composer son menu</h2>
        <p>Choisissez les plats d’un couvert pour estimer l’addition, hors boissons.</p>

      </div>
      <div className={styles.choices}>
        {menu.map(category => (
          <label key={category.title}>
            {category.title}
            <select value={choices[category.title] ?? ""} onChange={(event) => {
              const value = event.currentTarget.value;
              setChoices(previous => ({ ...previous, [category.title]: value }));
            }}>
              <option value="">Passer cette étape</option>
              {category.items.map(([name, , price]) => <option value={name} key={name}>{name} · {price} €</option>)}
            </select>
          </label>
        ))}
        <label>
          Service à réserver
          <select value={service} onChange={event => setService(event.target.value)}>
            <option value="midi">Déjeuner</option>
            <option value="soir">Dîner</option>
          </select>
        </label>
      </div>
      <aside className={styles.orderSlip} aria-label="Bon de table">
        <p className={styles.slipHeading}>Votre couvert <span>{service === "midi" ? "Déjeuner" : "Dîner"}</span></p>
        {selectedDishes.length > 0 && <ul>
          {selectedDishes.map(([name, , price]) => <li key={name}><span>{name}</span><strong>{price} €</strong></li>)}
        </ul>}
        <output className={styles.estimate} aria-live="polite">
          {total > 0 ? <>{total} € <span>par personne</span></> : <span className={styles.estimateEmpty}>Choisissez un plat pour voir le prix.</span>}
        </output>
        <Link className={styles.button} href={`${root}/reservation?service=${service}`}>Choisir une date</Link>
        <p className={styles.slipNote}>Estimation fictive, hors boissons. Les plats seront choisis sur place dans ce scénario.</p>
      </aside>
    </section>
  );
}

function Booking() {
  const preselect = (select: HTMLSelectElement | null) => {
    if (!select || select.value) return;
    const service = new URLSearchParams(location.search).get("service");
    if (service === "soir" || service === "midi") select.selectedIndex = service === "soir" ? 3 : 1;
  };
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
  if (submitted) return <div className={styles.confirmation} role="status"><h2>Simulation terminée.</h2><p>Le parcours a été simulé avec succès. Aucune réservation n’a été créée et aucune donnée n’a été envoyée.</p><button className={styles.button} onClick={() => setSubmitted(false)}>Recommencer la simulation</button></div>;
  return <SimulationForm className={styles.form} onSubmit={submit}>
    <div className={styles.formRow}><label>Votre nom<input autoComplete="off" defaultValue="Camille Exemple" required maxLength={100} placeholder="Camille Martin" /></label><label>Votre e-mail<input type="email" autoComplete="off" defaultValue="camille@example.com" required placeholder="camille@example.com" /></label></div>
    <div className={styles.formRow}><label>Date souhaitée<input type="date" name="date" min={minDate} required /></label><label>Nombre de personnes<select name="guests" defaultValue="2"><option value="1">1 personne</option><option value="2">2 personnes</option><option value="3">3 personnes</option><option value="4">4 personnes</option><option value="5">5 personnes</option><option value="6">6 personnes</option></select></label></div>
    <label>Service<select ref={preselect} name="service" defaultValue="" required><option value="" disabled>Choisir un horaire</option><option>Déjeuner · 12 h 30</option><option>Déjeuner · 13 h 30</option><option>Dîner · 19 h 30</option><option>Dîner · 20 h 30</option></select></label>
    <label>Un mot pour la maison <span>(facultatif)</span><textarea rows={3} maxLength={500} placeholder="Une occasion particulière, une préférence…" /></label>
    <label className={styles.check}><input type="checkbox" required />Je comprends qu’il s’agit d’une simulation sans réservation réelle.</label>
    {error && <p role="alert" className={styles.error}>{error}</p>}
    <button className={styles.button} type="submit">Simuler ma réservation </button>
    <p className={styles.formNote}>Ces informations restent dans cette page. Aucun envoi, aucun paiement.</p>
  </SimulationForm>;
}

export default function AuroraDemo({ section }: { section: string }) {
  const [evening, setEvening] = useState(false);
  const nav = [["", "Accueil"], ["carte", "La carte"], ["maison", "La maison"], ["reservation", "Réserver"]];
  return <div className={styles.site}>
    <div className={styles.demoStrip}><span>Table fictive · Réservation simulée</span><Link href="/realisations/restaurant-aurora">Retour à KORIX</Link></div>
    <header className={styles.header}><Link href={root} className={styles.logo} aria-label="Aurora Restaurant de saison — accueil">aurora<span>Restaurant de saison</span></Link><nav aria-label="Navigation Aurora">{nav.map(([slug, label]) => <Link key={slug} href={`${root}${slug ? `/${slug}` : ""}`} aria-current={section === slug ? "page" : undefined} className={slug === "reservation" ? styles.navBooking : undefined}>{label}</Link>)}</nav></header>

    {section === "" && <>
      <section className={styles.hero}>
        <img key={String(evening)} src={evening ? photos.table : "/assets/demos/aurora-midi.webp"} alt={evening ? "Tables en bois avant le service du soir" : "Tomates anciennes, pêche blanche et huile de basilic"} fetchPriority="high" />
        <div className={styles.heroContent}>
          <div className={styles.services} role="group" aria-label="Choisir le service">
            <button type="button" aria-pressed={!evening} onClick={() => setEvening(false)}>Déjeuner</button>
            <button type="button" aria-pressed={evening} onClick={() => setEvening(true)}>Dîner</button>
          </div>
          <div aria-live="polite">
            <h1>{evening ? <>La salle<br /><em>à la nuit.</em></> : <>Du marché<br /><em>à midi.</em></>}</h1>
            <p>{evening ? "Lieu rôti, beurre citronné et fraises à la verveine." : "Tomates anciennes, pêche blanche et huile de basilic."}</p>
            <p className={styles.servingHours}>{evening ? "Service à 19 h 30 et 20 h 30" : "Service à 12 h 30 et 13 h 30"}<br />Du mardi au samedi</p>
          </div>
          <Link className={styles.lightButton} href={`${root}/reservation?service=${evening ? "soir" : "midi"}`}>Réserver une table</Link>
        </div>
      </section>
      <section className={styles.story}><div><h2>Une table<br />pour déjeuner<br />ou dîner.</h2></div><div className={styles.storyCopy}><p>Aurora propose une carte française autour des légumes, du poisson et de la volaille. Trois entrées, trois plats, trois desserts : assez de choix pour composer son repas.</p><p>Le menu découverte réunit une entrée, un plat et un dessert. À la carte, le risotto du jardin et les fraises à la verveine côtoient le lieu jaune rôti et le chocolat intense.</p><Link className={styles.textLink} href={`${root}/maison`}>Découvrir le restaurant</Link></div></section>
      <section className={styles.season}><div className={styles.imageFrame}><img src={photos.plate} loading="lazy" alt="Assiette colorée composée de légumes de saison" /></div><div className={styles.seasonCopy}><h2>La carte<br />de saison.</h2><p>Œuf parfait aux champignons, volaille au thym, fraises et verveine. Retrouvez les plats, leurs accompagnements et les prix sur la carte.</p><div className={styles.menuTeaser}><span>Menu découverte</span><strong>48 €</strong><small>Entrée, plat et dessert · tarif fictif</small></div><Link className={styles.button} href={`${root}/carte`}>Voir la carte</Link></div></section>
      <section className={styles.gather}><h2>Déjeuner<br />ou dîner ?</h2><Link className={styles.lightButton} href={`${root}/reservation`}>Choisir une date</Link></section>
    </>}

    {section === "carte" && <>
      <section className={styles.pageIntro}><h1>La carte.</h1><p>Une proposition de menu entièrement fictive, imaginée pour cette démonstration. Prix illustratifs, en euros.</p><a className={styles.textLink} href="#composer-title">Composer mon menu <span aria-hidden="true">↓</span></a></section>
      <div className={styles.menuLayout}><div className={styles.menuPhoto}><img src="/assets/demos/aurora-midi.webp" alt="Tomates anciennes, pêche blanche et huile de basilic, entrée de la carte fictive" /><img src={photos.dessert} alt="Dessert aux fruits rouges et crème" loading="lazy" /></div><div className={styles.menuList}>{menu.map(category => <section key={category.title}><h2>{category.title}</h2>{category.items.map(([name, description, price]) => <div className={styles.dish} key={name}><div><h3>{name}</h3><p>{description}</p></div><span>{price} €</span></div>)}</section>)}<section className={styles.drinks}><h2>Boissons</h2><p>Verre de vin de sélection · 7 €<br />Limonade artisanale · 6 €<br />Infusion du jardin · 5 €</p><p className={styles.formNote}>Menu et boissons fictifs. Pour un véritable restaurant, disponibilités et allergènes seraient confirmés par l’équipe avant commande.</p></section></div></div>
      <MenuComposer />
    </>}

    {section === "maison" && <>
      <section className={styles.pageIntro}><h1>Le restaurant.</h1><p>De la mise en place au dessert, une journée chez Aurora en cinq images.</p></section>
      <Album />
      <section className={styles.story}><div><h2>La salle<br />et la table.</h2></div><div className={styles.storyCopy}><p>À midi, les premières tables se dressent près des fenêtres. Le soir, le service commence à 19 h 30 et la salle se resserre autour des petites tables en bois.</p><p>Du mardi au samedi, pour une à six personnes. Accès de plain-pied par la cour du marché. Lieu et horaires fictifs.</p></div></section>
      <section className={styles.season}><div className={styles.imageFrame}><img src={photos.cooking} alt="Préparation de légumes frais dans une cuisine" loading="lazy" /></div><div className={styles.seasonCopy}><h2>Légumes, poisson<br />et volaille.</h2><p>Le menu associe courgettes et petits pois dans le risotto, céleri et poireaux avec le lieu jaune, pommes de terre confites avec la volaille. Les desserts se partagent entre fruits, chocolat et fromages.</p><Link className={styles.textLink} href={`${root}/carte`}>Voir le menu illustratif</Link></div></section>
    </>}

    {section === "reservation" && <section className={styles.bookingPage}><div className={styles.bookingIntro}><h1>Réserver<br />une table.</h1><p>Utilisez des coordonnées fictives. Aurora est un restaurant fictif : aucune table ne sera réellement réservée.</p><img src={photos.table} alt="Tables accueillantes dans une salle de restaurant" /><div className={styles.hours}><h2>Services proposés</h2><p>Du mardi au samedi<br />Déjeuner · 12 h — 14 h<br />Dîner · 19 h — 22 h</p><small>Horaires illustratifs du concept.</small></div></div><div className={styles.bookingForm}><Booking /></div></section>}

    <footer className={styles.footer}><Link href={root} className={styles.footerLogo}>aurora</Link><p>Restaurant de saison.<br />Un concept fictif de KORIX.</p><div><Link href={`${root}/carte`}>La carte</Link><Link href={`${root}/maison`}>La maison</Link><Link href={`${root}/reservation`}>Réservation simulée</Link></div><small>Images de démonstration · Unsplash et création assistée par IA · Aucun établissement réel représenté.</small></footer>
  </div>;
}

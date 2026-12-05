"use client";

/* eslint-disable @next/next/no-img-element */
import { useState, type FormEvent } from "react";
import Link from "next/link";
import styles from "./NocturneDemo.module.css";

const base = "/demo/nocturne";
const photo = (id: string) => `/assets/demos/${id}.webp`;
const properties = [
  { id: "n01", name: "La maison des pins", city: "Bordeaux", type: "Maison", area: 186, rooms: 6, price: "895 000 €", image: photo("photo-1600596542815-ffad4c1539a9"), alt: "Maison contemporaine ouverte sur une terrasse et un jardin", description: "Un séjour ouvert sur le jardin, quatre chambres et une terrasse abritée. Ce scénario présente une maison pensée pour les journées en famille.", features: ["4 chambres", "Jardin arboré", "Terrasse couverte"] },
  { id: "n02", name: "L’appartement atelier", city: "Paris", type: "Appartement", area: 92, rooms: 4, price: "1 120 000 €", image: photo("photo-1600210492486-724fe5c67fb0"), alt: "Salon lumineux aux tons clairs avec grandes fenêtres", description: "Un espace de vie traversant, deux chambres et un bureau. Les matières naturelles et les volumes ouverts donnent le ton de ce projet fictif.", features: ["2 chambres", "Bureau séparé", "Lumière traversante"] },
  { id: "n03", name: "La villa des collines", city: "Nice", type: "Maison", area: 218, rooms: 7, price: "1 450 000 €", image: photo("photo-1613490493576-7fde63acd811"), alt: "Villa blanche contemporaine avec piscine et espace extérieur", description: "Une villa sur deux niveaux, de larges ouvertures et un extérieur conçu pour recevoir. Une présentation de démonstration, sans bien réellement commercialisé.", features: ["5 chambres", "Piscine", "Espaces extérieurs"] },
  { id: "n04", name: "Le duplex des quais", city: "Lyon", type: "Appartement", area: 114, rooms: 5, price: "685 000 €", image: photo("photo-1600607687920-4e2a09cf159d"), alt: "Intérieur résidentiel lumineux et mobilier contemporain", description: "Deux niveaux, trois chambres et une pièce de vie ouverte. Cette fiche illustre un parcours immobilier avec les informations essentielles accessibles immédiatement.", features: ["3 chambres", "Deux niveaux", "Pièce de vie ouverte"] },
  { id: "n05", name: "La maison jardin", city: "Lyon", type: "Maison", area: 148, rooms: 5, price: "745 000 €", image: photo("photo-1600047509807-ba8f99d2cdde"), alt: "Maison contemporaine entourée de végétation", description: "Une maison avec trois chambres, un espace de travail et un jardin. Les photographies et caractéristiques sont utilisées uniquement pour cette démonstration.", features: ["3 chambres", "Espace de travail", "Jardin privé"] },
];

function PropertyCard({ property }: { property: (typeof properties)[number] }) {
  return (
    <article className={styles.property}>
      <div className={styles.propertyImage}><img src={property.image} alt={property.alt} width={900} height={680} loading="lazy" data-source="stand-in" data-subject="architecture résidentielle" /></div>
      <div className={styles.propertyBody}>
        <p className={styles.propertyLocation}>{property.city} <span>{property.type}</span></p>
        <h3>{property.name}</h3>
        <p className={styles.propertyFacts}>{property.area} m² <span>·</span> {property.rooms} pièces</p>
        <div className={styles.propertyPrice}><span>{property.price}</span><small>Prix fictif</small></div>
        <details className={styles.propertyDetails}>
          <summary>Voir le bien <span aria-hidden="true">↗</span></summary>
          <p>{property.description}</p>
          <ul>{property.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <Link href={`${base}/contact`}>Simuler une demande de visite <span aria-hidden="true">→</span></Link>
        </details>
      </div>
    </article>
  );
}

export default function NocturneDemo({ section }: { section: string }) {
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const filtered = properties.filter((property) => (!city || property.city === city) && (!type || property.type === type));
  const nav = [{ label: "Accueil", slug: "" }, { label: "Les biens", slug: "biens" }, { label: "L’agence", slug: "agence" }, { label: "Votre projet", slug: "contact" }];

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (event.currentTarget.checkValidity()) setSubmitted(true);
  }

  return (
    <div className={styles.site} data-demo="nocturne">
      <div className={styles.demoBar}><span>Concept fictif par KORIX · Aucun bien réellement en vente</span><Link href="/realisations/immobilier-nocturne">Revenir à KORIX <span aria-hidden="true">↗</span></Link></div>
      <header className={styles.header}>
        <Link className={styles.brand} href={base} aria-label="Nocturne — accueil">nocturne<span>Immobilier</span></Link>
        <nav className={styles.nav} aria-label="Navigation Nocturne">{nav.map((item) => <Link key={item.slug} href={item.slug ? `${base}/${item.slug}` : base} aria-current={section === item.slug ? "page" : undefined}>{item.label}{item.slug === "contact" && <span aria-hidden="true">↗</span>}</Link>)}</nav>
      </header>

      {section === "" && <>
        <section className={styles.hero}>
          <div className={styles.heroCopy} data-enter>
            <p className={styles.eyebrow}>La sélection Nocturne</p>
            <h1>Maisons et appartements <em>de caractère.</em></h1>
            <p className={styles.lead}>Des volumes, de la lumière et une place pour votre quotidien. Parcourez cinq biens imaginés pour cette collection.</p>
            <Link className={styles.button} href={`${base}/biens`}>Voir les biens <span aria-hidden="true">↗</span></Link>
            <p className={styles.heroNote}>Paris · Lyon · Bordeaux · Nice</p>
          </div>
          <div className={styles.heroImage}><img src={photo("photo-1600607687939-ce8a6c25118c")} alt="Pièce de vie lumineuse, matières naturelles et ouverture sur l’extérieur" width={1300} height={1500} fetchPriority="high" data-source="stand-in" data-subject="intérieur résidentiel" /></div>
        </section>
        <section className={styles.selection} aria-labelledby="nocturne-selection">
          <div className={styles.sectionHeading}><div><p className={styles.eyebrow}>Les biens à regarder</p><h2 id="nocturne-selection">Trois lieux, trois façons d’habiter.</h2></div><Link className={styles.textLink} href={`${base}/biens`}>Voir toute la sélection <span aria-hidden="true">↗</span></Link></div>
          <div className={styles.propertyGrid}>{properties.slice(0, 3).map((property) => <PropertyCard key={property.id} property={property} />)}</div>
        </section>
        <section className={styles.agencySplit}>
          <div className={styles.agencyImage}><img src={photo("photo-1600210491892-03d54c0aaf87")} alt="Salon sobre et ouvert sur une salle à manger" width={1100} height={1200} loading="lazy" data-source="stand-in" data-subject="aménagement intérieur" /></div>
          <div className={styles.agencyCopy}><p className={styles.eyebrow}>L’approche Nocturne</p><h2>Un projet commence par votre façon de vivre.</h2><p>Un bureau au calme, une pièce pour recevoir, un jardin à partager. Nous avons construit ce parcours autour des questions qui donnent du sens à une recherche immobilière.</p><Link className={styles.textLink} href={`${base}/agence`}>Voir l’approche de l’agence <span aria-hidden="true">↗</span></Link></div>
        </section>
        <section className={styles.closing}><p className={styles.eyebrow}>Votre prochain lieu</p><h2>Parlons de votre recherche.</h2><p>Essayez le formulaire pour voir comment un premier contact peut prendre forme.</p><Link className={styles.button} href={`${base}/contact`}>Présenter mon projet <span aria-hidden="true">↗</span></Link></section>
      </>}

      {section === "biens" && <>
        <section className={styles.pageHeading}><p className={styles.eyebrow}>La collection</p><h1>Un lieu pour <em>votre quotidien.</em></h1><p>Cinq biens fictifs à parcourir. Les caractéristiques et les prix sont illustratifs ; aucune annonce ne correspond à une vente réelle.</p></section>
        <section className={styles.listings} aria-label="Sélection de biens">
          <div className={styles.filters}>
            <label>Ville<select value={city} onChange={(event) => setCity(event.target.value)}><option value="">Toutes les villes</option>{["Bordeaux", "Lyon", "Nice", "Paris"].map((value) => <option key={value}>{value}</option>)}</select></label>
            <label>Type de bien<select value={type} onChange={(event) => setType(event.target.value)}><option value="">Tous les biens</option><option>Maison</option><option>Appartement</option></select></label>
            <button type="button" className={styles.reset} onClick={() => { setCity(""); setType(""); }}>Réinitialiser les filtres <span aria-hidden="true">↺</span></button>
          </div>
          <p className={styles.resultCount} role="status">{filtered.length} bien{filtered.length > 1 ? "s" : ""} dans cette sélection</p>
          {filtered.length ? <div className={styles.listingGrid}>{filtered.map((property) => <PropertyCard key={property.id} property={property} />)}</div> : <div className={styles.empty}><h2>Aucun bien dans cette sélection.</h2><p>Essayez une autre ville ou un autre type de bien.</p><button className={styles.button} type="button" onClick={() => { setCity(""); setType(""); }}>Voir tous les biens <span aria-hidden="true">↗</span></button></div>}
        </section>
      </>}

      {section === "agence" && <>
        <section className={styles.pageHeading}><p className={styles.eyebrow}>L’agence</p><h1>L’immobilier, au plus près <em>de votre projet.</em></h1><p>Nocturne est une agence fictive imaginée pour montrer une autre manière de présenter les lieux, les besoins et les étapes d’une recherche.</p></section>
        <div className={styles.widePhoto}><img src={photo("photo-1600607687920-4e2a09cf159d")} alt="Grande pièce de vie ouverte aux matériaux naturels" width={1800} height={950} loading="lazy" data-source="stand-in" data-subject="architecture intérieure" /></div>
        <section className={styles.processSection}><div><p className={styles.eyebrow}>Un parcours lisible</p><h2>Du premier échange à la visite.</h2><p>Cette démonstration illustre les informations qu’une agence peut rendre accessibles à chaque étape.</p></div><ol className={styles.steps}><li><span>01</span><div><h3>Comprendre la recherche</h3><p>Localisation, budget, espace et usages : le point de départ est votre quotidien.</p></div></li><li><span>02</span><div><h3>Présenter les lieux</h3><p>Des photos, une surface et une description claire pour choisir les biens à regarder.</p></div></li><li><span>03</span><div><h3>Préparer la rencontre</h3><p>Un formulaire court rassemble votre projet avant un éventuel échange avec l’agence.</p></div></li></ol></section>
        <section className={styles.closing}><p className={styles.eyebrow}>Acheter ou vendre</p><h2>Chaque projet a son point de départ.</h2><Link className={styles.button} href={`${base}/contact`}>Présenter mon projet <span aria-hidden="true">↗</span></Link></section>
      </>}

      {section === "contact" && <section className={styles.contactSection}>
        <div className={styles.contactCopy}><p className={styles.eyebrow}>Votre projet</p><h1>Un premier échange <em>pour votre recherche.</em></h1><p>Parlez-nous du lieu que vous imaginez. Ce formulaire de démonstration fonctionne uniquement dans votre navigateur.</p><div className={styles.contactNote}><span aria-hidden="true">↗</span><p>Aucun message n’est envoyé et aucune visite n’est réservée.</p></div><img src={photo("photo-1600210492486-724fe5c67fb0")} alt="Coin salon clair et confortable" width={900} height={640} loading="lazy" data-source="stand-in" data-subject="espace de vie" /></div>
        <div className={styles.formPanel}>{submitted ? <div className={styles.success} role="status"><span aria-hidden="true">✓</span><h2>Votre demande a été simulée.</h2><p>Aucun message n’a été envoyé et aucune visite n’a été réservée. Cette étape montre la confirmation qu’un visiteur pourrait recevoir.</p><button className={styles.button} type="button" onClick={() => setSubmitted(false)}>Essayer une autre demande <span aria-hidden="true">↗</span></button><Link className={styles.textLink} href={`${base}/biens`}>Revenir aux biens</Link></div> : <form onSubmit={submitContact} className={styles.form}>
          <h2>Présenter mon projet</h2><p className={styles.formIntro}>Tous les champs sont requis, sauf la précision du projet.</p>
          <label htmlFor="nocturne-name">Nom complet<input id="nocturne-name" name="name" autoComplete="name" required maxLength={100} /></label>
          <label htmlFor="nocturne-email">Adresse e-mail<input id="nocturne-email" name="email" type="email" autoComplete="email" required maxLength={200} /></label>
          <label htmlFor="nocturne-project">Mon projet<select id="nocturne-project" name="project" required defaultValue=""><option value="" disabled>Choisir un projet</option><option>Acheter un bien</option><option>Vendre un bien</option><option>Demander une visite fictive</option><option>Préparer une recherche</option></select></label>
          <label htmlFor="nocturne-message">Précision du projet <span>(facultatif)</span><textarea id="nocturne-message" name="message" rows={4} maxLength={2000} /></label>
          <label className={styles.checkbox}><input type="checkbox" required name="demo-consent" /><span>Je comprends qu’il s’agit d’une simulation, sans envoi ni réservation réelle.</span></label>
          <button type="submit" className={styles.button}>Simuler ma demande <span aria-hidden="true">↗</span></button>
        </form>}</div>
      </section>}

      <footer className={styles.footer}><div className={styles.footerTop}><Link className={styles.brand} href={base}>nocturne<span>Immobilier</span></Link><p>Des lieux à regarder.<br />Un projet à imaginer.</p><Link className={styles.textLink} href={`${base}/contact`}>Présenter mon projet <span aria-hidden="true">↗</span></Link></div><div className={styles.footerBottom}><span>Concept KORIX · Tous les biens et prix sont fictifs.</span><a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Photographies via Unsplash</a><Link href="/realisations/immobilier-nocturne">Retour au portfolio KORIX</Link></div></footer>
    </div>
  );
}

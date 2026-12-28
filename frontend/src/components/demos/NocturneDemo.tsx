"use client";

import { SimulationForm } from "./SimulationForm";

/* eslint-disable @next/next/no-img-element */
import { Suspense, useRef, useState, type FormEvent } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, RotateCcw } from "lucide-react";
import styles from "./NocturneDemo.module.css";

const base = "/demo/nocturne";
const photo = (id: string) => `/assets/demos/${id}.webp`;
const thumbnail = (url: string) => url.replace("/assets/demos/", "/assets/demos/nocturne/");
const properties = [
  { id: "n01", name: "Maison avec piscine", city: "Bordeaux", type: "Maison", area: 186, rooms: 6, price: "895 000 €", image: photo("photo-1600596542815-ffad4c1539a9"), alt: "Maison contemporaine blanche avec piscine et larges baies vitrées", description: "Une façade blanche, de grandes baies et une piscine extérieure. Cette fiche fictive associe les photographies aux surfaces et aux pièces à examiner avant une visite.", features: ["4 chambres", "Piscine extérieure", "Terrasse"] },
  { id: "n02", name: "L’appartement atelier", city: "Paris", type: "Appartement", area: 92, rooms: 4, price: "1 120 000 €", image: photo("photo-1600210492486-724fe5c67fb0"), alt: "Salon lumineux aux tons clairs avec grandes fenêtres", description: "Un espace de vie traversant, deux chambres et un bureau. Les matières naturelles et les volumes ouverts donnent le ton de ce projet fictif.", features: ["2 chambres", "Bureau séparé", "Lumière traversante"] },
  { id: "n03", name: "La villa des collines", city: "Nice", type: "Maison", area: 218, rooms: 7, price: "1 450 000 €", image: photo("photo-1613490493576-7fde63acd811"), alt: "Villa blanche contemporaine avec piscine et espace extérieur", description: "Une villa sur deux niveaux, de larges ouvertures et un extérieur conçu pour recevoir. Une présentation de démonstration, sans bien réellement commercialisé.", features: ["5 chambres", "Piscine", "Espaces extérieurs"] },
  { id: "n04", name: "Le duplex des quais", city: "Lyon", type: "Appartement", area: 114, rooms: 5, price: "685 000 €", image: photo("photo-1600607687920-4e2a09cf159d"), alt: "Intérieur résidentiel lumineux et mobilier contemporain", description: "Deux niveaux, trois chambres et une pièce de vie ouverte. Cette fiche illustre un parcours immobilier avec les informations essentielles accessibles immédiatement.", features: ["3 chambres", "Deux niveaux", "Pièce de vie ouverte"] },
  { id: "n05", name: "La maison jardin", city: "Lyon", type: "Maison", area: 148, rooms: 5, price: "745 000 €", image: photo("photo-1600047509807-ba8f99d2cdde"), alt: "Maison contemporaine entourée de végétation", description: "Une maison avec trois chambres, un espace de travail et un jardin. Les photographies et caractéristiques sont utilisées uniquement pour cette démonstration.", features: ["3 chambres", "Espace de travail", "Jardin privé"] },
];

const interiors: Record<string, [string, string]> = {
  n01: ["photo-1600566753086-00f18fb6b3ea", "Salon ouvert sur un escalier en bois"],
  n02: ["photo-1615874959474-d609969a20ed", "Chambre aux murs sauge"],
  n03: ["photo-1616486338812-3dadae4b4ace", "Séjour aux tons de lin"],
  n04: ["photo-1600210491892-03d54c0aaf87", "Salon avec poutres et fenêtres cintrées"],
  n05: ["photo-1600607687939-ce8a6c25118c", "Séjour avec baie sur le jardin"],
};

const visitNotes: Record<string, { layout: string; question: string }> = {
  n01: { layout: "Séjour sur terrasse au rez-de-chaussée, chambres à l’étage.", question: "Le soleil atteint-il la terrasse en fin de journée ?" },
  n02: { layout: "Séjour traversant, bureau indépendant, deux chambres côté cour.", question: "Le bureau est-il isolé du séjour pour travailler au calme ?" },
  n03: { layout: "Séjour et terrasse sur le même niveau, chambres réparties sur deux étages.", question: "Quels espaces extérieurs restent à l’ombre l’après-midi ?" },
  n04: { layout: "Cuisine et séjour en bas, trois chambres sur le niveau haut.", question: "Quelle est la largeur de l’escalier entre les deux niveaux ?" },
  n05: { layout: "Pièce de vie ouverte sur le jardin, bureau à l’écart du séjour.", question: "Le jardin est-il accessible directement depuis la rue ?" },
};

function ProjectField({ propertyId }: { propertyId?: string | null }) {
  const property = properties.find(item => item.id === propertyId);
  return (
    <>
      {property && <aside className={styles.selectedProperty} aria-label="Bien sélectionné">
        <img src={thumbnail(property.image)} alt="" width={180} height={138} loading="lazy" />
        <div><p>{property.city} · {property.area} m²</p><strong>{property.name}</strong><p>{property.price} · Prix fictif</p></div>
      </aside>}
      <label htmlFor="nocturne-project">
        Mon projet
        <select key={property?.id ?? ""} id="nocturne-project" name="project" required defaultValue={property ? "Demander une visite fictive" : ""}>
          <option value="" disabled>Choisir un projet</option>
          <option>Acheter un bien</option>
          <option>Vendre un bien</option>
          <option>Demander une visite fictive</option>
          <option>Préparer une recherche</option>
        </select>
      </label>
    </>
  );
}

function SelectedProject() {
  const params = useSearchParams();
  return <ProjectField propertyId={params.get("bien")} />;
}

function PropertyCard({ property }: { property: (typeof properties)[number] }) {
  const [detail, setDetail] = useState(false);
  const [id, description] = interiors[property.id];
  return (
    <article className={styles.property} id={property.id} tabIndex={-1}>
      <div className={styles.propertyImage}>
        <img key={String(detail)} src={detail ? photo(id) : thumbnail(property.image)} alt={detail ? description : property.alt}
          width={900} height={680} loading="lazy" decoding="async" />
        <button type="button" className={styles.switchView} onClick={() => setDetail(!detail)}
          aria-label={`${detail ? "02" : "01"} / 02 · Photo suivante de ${property.name}, ${detail ? "2" : "1"} sur 2`}>
          {detail ? "02" : "01"} / 02 <ArrowRight size={18} aria-hidden="true" />
        </button>
      </div>
      <div className={styles.propertyBody}>
        <p className={styles.propertyLocation}>{property.city} <span>{property.type}</span></p>
        <h3>{property.name}</h3>
        <p className={styles.propertyFacts}>{property.area} m² <span>·</span> {property.rooms} pièces</p>
        <div className={styles.propertyPrice}><span>{property.price}</span><small>Prix fictif</small></div>
        <details className={styles.propertyDetails}>
          <summary>Voir le bien <ArrowUpRight aria-hidden="true" size={17} /></summary>
          <p>{property.description}</p>
          <ul>{property.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
          <dl className={styles.visitNotes}>
            <dt>Distribution fictive</dt>
            <dd>{visitNotes[property.id].layout}</dd>
            <dt>Question pour la visite</dt>
            <dd>{visitNotes[property.id].question}</dd>
          </dl>
          <Link href={`${base}/contact?bien=${property.id}`}>Simuler une demande de visite <ArrowRight aria-hidden="true" size={17} /></Link>
        </details>
      </div>
    </article>
  );
}

export default function NocturneDemo({ section }: { section: string }) {
  const [edition, setEdition] = useState(0);
  const featuredProperty = edition === 0 ? null : properties[edition];
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("");
  const [type, setType] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const results = useRef<HTMLParagraphElement>(null);
  const filtered = properties.filter((property) => [property.city, property.name, ...property.features].join(" ").toLocaleLowerCase("fr").includes(query.trim().toLocaleLowerCase("fr")) &&
    (!city || property.city === city) && (!type || property.type === type));
  const hasFilters = Boolean(city || type || query.trim());
  const nav = [{ label: "Accueil", slug: "" }, { label: "Les biens", slug: "biens" }, { label: "L’agence", slug: "agence" }, { label: "Votre projet", slug: "contact" }];

  function resetFilters() {
    setCity("");
    setType("");
    setQuery("");
    results.current?.focus({ preventScroll: true });
  }

  function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (event.currentTarget.checkValidity()) setSubmitted(true);
  }

  return (
    <div className={styles.site} data-demo="nocturne">
      <div className={styles.demoBar}><span>Agence fictive · Biens et prix fictifs</span><Link href="/realisations/immobilier-nocturne">Revenir à KORIX <ArrowUpRight aria-hidden="true" size={15} /></Link></div>
      <header className={styles.header}>
        <Link className={styles.brand} href={base}>nocturne <span>Immobilier</span></Link>
        <nav className={styles.nav} aria-label="Navigation Nocturne">{nav.map((item) => <Link key={item.slug} href={item.slug ? `${base}/${item.slug}` : base} aria-current={section === item.slug ? "page" : undefined}>{item.label}{item.slug === "contact" && <ArrowUpRight aria-hidden="true" size={16} />}</Link>)}</nav>
      </header>

      {section === "" && <>
        <section className={styles.hero}>
          <div className={styles.heroCopy} data-enter>
            <h1>Habiter <br />la lumière.</h1>
            <p className={styles.lead}>Cinq lieux choisis pour leurs ouvertures, du salon traversant à la maison de verre.</p>
            <Link className={styles.button} href={`${base}/biens`}>Voir les biens <ArrowUpRight aria-hidden="true" size={17} /></Link>
          </div>
          <div className={styles.heroImage}>
            <img key={edition} src={edition === 0 ? photo("photo-1600585154340-be6161a56a0c") : properties[edition].image} alt={edition === 0 ? "Maison de verre au crépuscule" : properties[edition].alt} fetchPriority="high" />
            <div className={styles.editions}>
              <div className={styles.editionCaption}>
                <span aria-live="polite">{["À la tombée du jour", "Lumière traversante", "Plein sud"][edition]}</span>
                {featuredProperty && <Link href={`${base}/biens#${featuredProperty.id}`}>
                  {featuredProperty.city} · {featuredProperty.area} m² <ArrowUpRight size={14} aria-hidden="true" />
                  <span className={styles.hiddenDetail}> · Voir {featuredProperty.name}</span>
                </Link>}
              </div>
              <div className={styles.editionNav}>
                <button type="button" aria-label="Cadrage précédent" onClick={() => setEdition(previous => (previous + 2) % 3)}><ArrowLeft size={17} aria-hidden="true" /></button>
                <span aria-hidden="true">0{edition+1} / 03</span>
                <button type="button" aria-label={`Cadrage suivant · 0${edition+1} / 03`} onClick={() => setEdition(previous => (previous + 1) % 3)}><ArrowRight size={17} aria-hidden="true" /></button>
              </div>
            </div>
          </div>
        </section>
        <section className={styles.selection} aria-labelledby="nocturne-selection">
          <div className={styles.sectionHeading}><h2 id="nocturne-selection">La sélection</h2><Link className={styles.textLink} href={`${base}/biens`}>Voir les 5 biens <ArrowUpRight aria-hidden="true" size={17} /></Link></div>
          <div className={styles.propertyGrid}>{properties.slice(0, 3).map((property) => <PropertyCard key={property.id} property={property} />)}</div>
        </section>
        <section className={styles.agencySplit}>
          <div className={styles.agencyImage}><img src={thumbnail(photo("photo-1600210491892-03d54c0aaf87"))} alt="Salon sobre et ouvert sur une salle à manger" width={1100} height={1200} loading="lazy" data-source="stand-in" data-subject="aménagement intérieur" /></div>
          <div className={styles.agencyCopy}><h2>Avant de choisir un bien</h2><p>Surface, nombre de pièces, extérieurs et budget : les fiches rassemblent les premiers critères d’une recherche. Ouvrez les détails pour préparer les questions d’une visite.</p><Link className={styles.textLink} href={`${base}/agence`}>Voir le parcours de recherche <ArrowUpRight aria-hidden="true" size={17} /></Link></div>
        </section>
        <section className={styles.closing}><div><h2>Votre recherche</h2><p>Ville, budget, type de bien : préparez une première demande.</p></div><Link className={styles.button} href={`${base}/contact`}>Présenter mon projet <ArrowUpRight aria-hidden="true" size={17} /></Link></section>
      </>}

      {section === "biens" && <>
        <section className={`${styles.pageHeading} ${styles.listingHeading}`}><h1>Les biens</h1><p>Cinq annonces fictives. Affinez votre recherche pour découvrir la distribution et les détails de chaque bien.</p></section>
        <section className={styles.listings} aria-label="Sélection de biens">
          <div className={styles.filters}>
            <label>Rechercher<input type="search" placeholder="Jardin, atelier…" value={query} onChange={event => setQuery(event.target.value)} /></label>
            <label>Ville<select value={city} onChange={(event) => setCity(event.target.value)}><option value="">Toutes les villes</option>{["Bordeaux", "Lyon", "Nice", "Paris"].map((value) => <option key={value}>{value}</option>)}</select></label>
            <label>Type de bien<select value={type} onChange={(event) => setType(event.target.value)}><option value="">Tous les biens</option><option>Maison</option><option>Appartement</option></select></label>
          </div>
          <div className={styles.resultsBar}>
            <p className={styles.resultCount} role="status" ref={results} tabIndex={-1}>{filtered.length} bien{filtered.length > 1 ? "s" : ""} dans cette sélection</p>
            {hasFilters && <button type="button" className={styles.reset} onClick={resetFilters}>Réinitialiser les filtres <RotateCcw aria-hidden="true" size={16} /></button>}
          </div>
          {filtered.length ? <div className={styles.listingGrid}>{filtered.map((property) => <PropertyCard key={property.id} property={property} />)}</div> : <div className={styles.empty}><h2>Aucun bien dans cette sélection.</h2><p>Essayez une autre ville ou un autre type de bien.</p><button className={styles.button} type="button" onClick={resetFilters}>Voir tous les biens <ArrowUpRight aria-hidden="true" size={17} /></button></div>}
        </section>
      </>}

      {section === "agence" && <>
        <section className={styles.pageHeading}><h1>L’agence Nocturne</h1><p>Un concept d’agence immobilière réalisé par KORIX. Ce site présente une sélection de biens fictifs et le parcours d’un premier contact.</p></section>
        <div className={styles.widePhoto}><img src={photo("photo-1600607687920-4e2a09cf159d")} alt="Grande pièce de vie ouverte aux matériaux naturels" width={1800} height={950} loading="lazy" data-source="stand-in" data-subject="architecture intérieure" /></div>
        <section className={styles.processSection}><div><h2>Préparer une visite</h2><p>Le catalogue permet de comparer les informations d’un bien avant de préciser votre recherche.</p></div><ul className={styles.steps}><li><div><h3>Vos critères</h3><p>Choisissez une ville et un type de bien dans la sélection.</p></div></li><li><div><h3>Les caractéristiques</h3><p>Consultez la surface, le nombre de pièces, le prix et les détails de chaque fiche.</p></div></li><li><div><h3>Votre demande</h3><p>Présentez votre projet dans le formulaire. L’envoi reste simulé dans cette démonstration.</p></div></li></ul></section>
        <section className={styles.closing}><div><h2>Acheter ou vendre</h2><p>Précisez le type de projet que vous souhaitez présenter.</p></div><Link className={styles.button} href={`${base}/contact`}>Présenter mon projet <ArrowUpRight aria-hidden="true" size={17} /></Link></section>
      </>}

      {section === "contact" && <section className={styles.contactSection}>
        <div className={styles.contactCopy}><h1>Présenter votre projet</h1><p>Indiquez le type de recherche et les critères que vous souhaitez partager. Ce formulaire fonctionne uniquement dans votre navigateur.</p><div className={styles.contactNote}><p>Aucun message n’est envoyé et aucune visite n’est réservée.</p></div><img src={photo("photo-1600210492486-724fe5c67fb0")} alt="Coin salon avec fauteuils, plantes et grandes fenêtres" width={900} height={640} loading="lazy" data-source="stand-in" data-subject="espace de vie" /></div>
        <div className={styles.formPanel}>{submitted ? <div className={styles.success} role="status"><span aria-hidden="true"><Check size={25} /></span><h2>Votre demande a été simulée.</h2><p>Aucun message n’a été envoyé et aucune visite n’a été réservée. Cette étape montre la confirmation qu’un visiteur pourrait recevoir.</p><button className={styles.button} type="button" onClick={() => setSubmitted(false)}>Essayer une autre demande <ArrowUpRight aria-hidden="true" size={17} /></button><Link className={styles.textLink} href={`${base}/biens`}>Revenir aux biens</Link></div> : <SimulationForm onSubmit={submitContact} className={styles.form}>
          <h2>Présenter mon projet</h2><p className={styles.formIntro}>Utilisez des coordonnées fictives. La précision du projet est facultative.</p>
          <label htmlFor="nocturne-name">Nom complet<input id="nocturne-name" autoComplete="off" defaultValue="Camille Exemple" required maxLength={100} /></label>
          <label htmlFor="nocturne-email">Adresse e-mail<input id="nocturne-email" type="email" autoComplete="off" defaultValue="camille@example.com" required maxLength={200} /></label>
          <Suspense fallback={<ProjectField />}><SelectedProject /></Suspense>
          <label htmlFor="nocturne-message">Précision du projet <span>(facultatif)</span><textarea id="nocturne-message" rows={4} maxLength={2000} /></label>
          <label className={styles.checkbox}><input type="checkbox" required name="demo-consent" /><span>Je comprends qu’il s’agit d’une simulation, sans envoi ni réservation réelle.</span></label>
          <button type="submit" className={styles.button}>Simuler ma demande <ArrowUpRight aria-hidden="true" size={17} /></button>
        </SimulationForm>}</div>
      </section>}

      <footer className={styles.footer}><div className={styles.footerTop}><Link className={styles.brand} href={base}>nocturne<span>Immobilier</span></Link><p>Paris · Lyon<br />Bordeaux · Nice</p><Link className={styles.textLink} href={`${base}/contact`}>Présenter mon projet <ArrowUpRight aria-hidden="true" size={17} /></Link></div><div className={styles.footerBottom}><span>Concept KORIX · Tous les biens et prix sont fictifs.</span><a href="https://unsplash.com" target="_blank" rel="noopener noreferrer">Photographies via Unsplash</a><Link href="/realisations/immobilier-nocturne">Retour au portfolio KORIX</Link></div></footer>
    </div>
  );
}

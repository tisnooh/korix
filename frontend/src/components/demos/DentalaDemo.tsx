"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { useEffect, useRef, useState, type FormEvent } from "react";
import s from "./DentalaDemo.module.css";

const base = "/demo/dentala";
const photos = {
  room: "/assets/demos/photo-1629909613654-28e377c37b09.webp",
  care: "/assets/demos/photo-1606811971618-4486d14f3f99.webp",
  detail: "/assets/demos/photo-1609840114035-3c981b782dfe.webp",
};
const services = [
  { title: "Consultation & prévention", text: "Un espace pour faire le point, poser vos questions et comprendre les prochaines étapes proposées lors d’une consultation.", tag: "Comprendre" },
  { title: "Soins conservateurs", text: "Une présentation des soins courants et de leur déroulement. Le choix d’un traitement relève toujours d’un examen individuel.", tag: "Préserver" },
  { title: "Projet esthétique", text: "Un premier échange autour de vos attentes. Les possibilités, les limites et le devis seraient expliqués avant toute décision.", tag: "Échanger" },
];

function Appointment() {
  const [sent, setSent] = useState(false);
  const [dateError, setDateError] = useState("");
  const statusRef = useRef<HTMLDivElement>(null);
  useEffect(() => { if (sent) statusRef.current?.focus(); }, [sent]);
  const today = () => new Date().toLocaleDateString("en-CA");
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const date = String(new FormData(form).get("date") || "");
    if (date < today()) { setDateError("Choisissez une date à partir d’aujourd’hui."); form.querySelector<HTMLInputElement>('[name="date"]')?.focus(); return; }
    setDateError(""); setSent(true);
  }
  return <section className={s.appointment}>
    <div><p className={s.eyebrow}>Un premier échange</p><h1>Faisons place<br />à vos questions.</h1><p>Choisissez vos préférences pour découvrir le parcours de demande de rendez-vous.</p><div className={s.notice}><strong>Vous êtes dans une démonstration.</strong><p>Aucun cabinet n’est contacté, aucune donnée n’est transmise et aucun créneau n’est réservé. N’indiquez aucune information médicale.</p></div><p className={s.small}>Pour un besoin de santé réel, contactez un professionnel de santé. Ce site fictif ne propose ni consultation ni conseil médical.</p></div>
    {sent ? <div ref={statusRef} className={s.success} role="status" tabIndex={-1}><span aria-hidden="true">✓</span><h2>Simulation terminée.</h2><p>Votre demande de démonstration a été validée localement. Aucun rendez-vous n’a été pris et aucun message n’a été envoyé.</p><button className={s.button} onClick={() => setSent(false)}>Recommencer la démonstration</button></div> : <form className={s.form} onSubmit={submit}>
      <h2>Demande de démonstration</h2><p>Utilisez des coordonnées fictives.</p>
      <label>Votre nom<input name="name" autoComplete="off" required maxLength={100} placeholder="Camille Exemple" /></label>
      <label>Adresse e-mail<input name="email" type="email" autoComplete="off" required placeholder="camille@example.com" /></label>
      <label>Objet de la demande<select name="reason" required defaultValue=""><option value="" disabled>Choisir un motif</option><option>Première visite</option><option>Consultation de suivi</option><option>Renseignement</option></select></label>
      <div className={s.formRow}><label>Date souhaitée<input type="date" name="date" required min={today()} aria-describedby={dateError ? "dentala-date-error" : undefined} aria-invalid={Boolean(dateError)} onChange={() => setDateError("")} /></label><label>Préférence<select name="time" required defaultValue=""><option value="" disabled>Choisir</option><option>Matin</option><option>Après-midi</option><option>Sans préférence</option></select></label></div>
      {dateError && <p id="dentala-date-error" role="alert">{dateError}</p>}
      <label className={s.checkbox}><input type="checkbox" required />Je comprends qu’il s’agit d’une simulation sans réservation.</label><button className={s.button} type="submit">Simuler ma demande <span aria-hidden="true">↗</span></button>
    </form>}
  </section>;
}

export default function DentalaDemo({ section }: { section: string }) {
  const [menu, setMenu] = useState(false);
  const home = section === "";
  return <div className={s.site}>
    <div className={s.demo}><span>CONCEPT KORIX · Cabinet fictif · Photos d’illustration</span><Link href="/realisations/clinique-dentala">Retour au projet <span aria-hidden="true">↗</span></Link></div>
    <header className={s.header}><Link className={s.brand} href={base} aria-label="Dentala, accueil"><span aria-hidden="true">✳</span> dentala<span className={s.brandDot}>.</span></Link><button className={s.menu} aria-expanded={menu} aria-controls="dentala-navigation" onClick={() => setMenu(!menu)}>{menu ? "Fermer" : "Menu"}</button><nav id="dentala-navigation" className={`${s.nav} ${menu ? s.open : ""}`} aria-label="Navigation Dentala">{[["", "Accueil"], ["soins", "Nos soins"], ["cabinet", "Le cabinet"], ["rendez-vous", "Prendre rendez-vous"]].map(([slug, label]) => <Link key={slug} href={`${base}${slug ? `/${slug}` : ""}`} aria-current={section === slug ? "page" : undefined} onClick={() => setMenu(false)}>{label}{slug === "rendez-vous" && <span aria-hidden="true"> ↗</span>}</Link>)}</nav></header>
    {home && <>
      <section className={s.hero}><div className={s.heroCopy}><p className={s.eyebrow}>Dentala · Concept de cabinet dentaire</p><h1>Votre sourire.<br />À votre rythme.</h1><p>Un lieu pensé pour prendre le temps d’écouter, d’expliquer et de vous accompagner.</p><Link className={s.button} href={`${base}/rendez-vous`}>Prendre rendez-vous <span aria-hidden="true">↗</span></Link><div className={s.heroFoot}><span className={s.line} />Une autre idée de la visite au cabinet.</div></div><div className={s.heroImage}><img src={photos.room} alt="Salle de soins dentaires lumineuse, photographie d’illustration" fetchPriority="high" /><div className={s.imageMark}>Un cadre clair.<br />Un accueil attentif.</div></div></section>
      <section className={s.services}><div className={s.sectionHead}><p className={s.eyebrow}>Les soins</p><h2>Comprendre avant<br />de décider.</h2><p>Une information lisible pour préparer votre visite. Chaque situation nécessite l’évaluation d’un professionnel.</p></div><div className={s.serviceList}>{services.map((item, index) => <Link href={`${base}/soins`} key={item.title}><span className={s.number}>0{index + 1}</span><div><h3>{item.title}</h3><p>{item.text}</p></div><span className={s.arrow} aria-hidden="true">↗</span></Link>)}</div></section>
      <section className={s.split}><div className={s.photo}><img src={photos.care} loading="lazy" alt="Matériel et environnement de soins dentaires, illustration" /></div><div><p className={s.eyebrow}>L’esprit Dentala</p><h2>Moins d’inconnues.<br />Plus de dialogue.</h2><p>La visite commence par une conversation. Dans ce concept, chaque étape trouve sa place : votre demande, les explications, puis le temps de réfléchir.</p><p>Des espaces ouverts, une palette douce et des informations accessibles : le cabinet est imaginé autour d’un accueil simple.</p><Link className={s.textLink} href={`${base}/cabinet`}>Découvrir le cabinet <span aria-hidden="true">↗</span></Link></div></section>
      <section className={s.closing}><p className={s.eyebrow}>La première étape</p><h2>Et si on en parlait ?</h2><p>Découvrez notre parcours de prise de contact en quelques instants.</p><Link className={s.button} href={`${base}/rendez-vous`}>Prendre rendez-vous <span aria-hidden="true">↗</span></Link></section>
    </>}
    {section === "soins" && <><section className={s.innerHero}><p className={s.eyebrow}>Nos soins</p><h1>Des explications claires.<br />Des choix éclairés.</h1><p>Cette présentation illustre l’offre d’un cabinet fictif. Elle ne constitue pas un diagnostic ni une recommandation de traitement.</p><img src={photos.detail} alt="Environnement dentaire, photographie d’illustration" fetchPriority="high" /></section><section className={s.careDetails}>{services.map((item, index) => <article key={item.title}><p className={s.eyebrow}>0{index + 1} · {item.tag}</p><h2>{item.title}</h2><p>{item.text}</p><h3>Le temps d’un échange</h3><p>Le rendez-vous permettrait de recueillir votre demande et de vous présenter les étapes possibles. Les modalités, les honoraires et les éventuelles alternatives seraient abordés avec le praticien.</p><Link className={s.textLink} href={`${base}/rendez-vous`}>Découvrir la demande de rendez-vous ↗</Link></article>)}</section><section className={s.faq}><h2>Avant votre visite</h2><details><summary>Comment se déroule une première visite ?</summary><p>Dans ce parcours illustratif, la première visite débute par un échange sur votre demande, suivi des explications du professionnel. La prise de contact sur ce site reste une simulation.</p></details><details><summary>Puis-je connaître le tarif d’un soin ?</summary><p>Aucun tarif médical n’est proposé par ce cabinet fictif. Dans un cabinet réel, les honoraires et le devis sont à demander directement au professionnel concerné.</p></details><details><summary>Puis-je réserver un véritable rendez-vous ici ?</summary><p>Non. Cette démonstration KORIX présente une interface de réservation ; elle ne transmet aucune demande.</p></details></section></>}
    {section === "cabinet" && <><section className={s.innerHero}><p className={s.eyebrow}>Le cabinet</p><h1>Un lieu imaginé<br />pour vous accueillir.</h1><p>Dentala est un concept de cabinet : une identité calme, des espaces lumineux et une place centrale accordée à l’échange.</p><img src={photos.room} alt="Salle de consultation dentaire utilisée pour illustrer le concept" fetchPriority="high" /></section><section className={s.split}><div><p className={s.eyebrow}>Notre approche</p><h2>Le soin commence<br />par l’écoute.</h2><p>Prendre le temps de formuler une question. Savoir à quoi s’attendre. Pouvoir demander une explication supplémentaire. Ces intentions guident l’expérience imaginée pour Dentala.</p><p>Aucune équipe médicale, adresse ou qualification professionnelle n’est représentée ici. Les photographies sont des illustrations, pas les locaux d’un cabinet Dentala existant.</p><Link className={s.textLink} href={`${base}/soins`}>Explorer les soins présentés ↗</Link></div><div className={s.photo}><img src={photos.detail} loading="lazy" alt="Détail d’un espace de soins, illustration du concept" /></div></section><section className={s.closing}><p className={s.eyebrow}>Votre visite, simplement</p><h2>Une étape à la fois.</h2><p>Demande de contact, échange, explications : explorez le début du parcours dans notre formulaire de démonstration.</p><Link className={s.button} href={`${base}/rendez-vous`}>Prendre rendez-vous ↗</Link></section></>}
    {section === "rendez-vous" && <Appointment />}
    <footer className={s.footer}><Link href={base} className={s.brand}>✳ dentala.</Link><p>Un concept de cabinet dentaire par KORIX.<br />Aucun service de santé n’est proposé sur ce site.</p><div><Link href={`${base}/soins`}>Nos soins</Link><Link href={`${base}/cabinet`}>Le cabinet</Link><Link href="/realisations/clinique-dentala">Le projet KORIX ↗</Link></div><small>Photographies d’illustration : Unsplash · Démonstration fictive</small></footer>
  </div>;
}

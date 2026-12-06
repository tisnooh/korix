"use client";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import s from "./DentalaDemo.module.css";

const base = "/demo/dentala";
const photos = {
  room: "/assets/demos/photo-1629909613654-28e377c37b09.webp",
  care: "/assets/demos/photo-1606811971618-4486d14f3f99.webp",
  detail: "/assets/demos/photo-1609840114035-3c981b782dfe.webp",
};
const services = [
  { title: "Consultation & prévention", text: "Un espace pour faire le point, poser vos questions et comprendre les prochaines étapes proposées lors d’une consultation." },
  { title: "Soins conservateurs", text: "Une présentation des soins courants et de leur déroulement. Le choix d’un traitement relève toujours d’un examen individuel." },
  { title: "Projet esthétique", text: "Un premier échange autour de vos attentes. Les possibilités, les limites et le devis seraient expliqués avant toute décision." },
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
    <div><h1>Demande de<br />rendez-vous.</h1><p>Choisissez vos préférences pour découvrir le parcours de demande de rendez-vous.</p><div className={s.notice}><strong>Vous êtes dans une démonstration.</strong><p>Aucun cabinet n’est contacté, aucune donnée n’est transmise et aucun créneau n’est réservé. N’indiquez aucune information médicale.</p></div><p className={s.small}>Pour un besoin de santé réel, contactez un professionnel de santé. Ce site fictif ne propose ni consultation ni conseil médical.</p></div>
    {sent ? <div ref={statusRef} className={s.success} role="status" tabIndex={-1}><span aria-hidden="true"><Check aria-hidden="true" size={30} /></span><h2>Simulation terminée.</h2><p>Votre demande de démonstration a été validée localement. Aucun rendez-vous n’a été pris et aucun message n’a été envoyé.</p><button className={s.button} onClick={() => setSent(false)}>Recommencer la démonstration</button></div> : <form className={s.form} onSubmit={submit}>
      <h2>Demande de démonstration</h2><p>Utilisez des coordonnées fictives.</p>
      <label>Votre nom<input name="name" autoComplete="off" required maxLength={100} placeholder="Camille Exemple" /></label>
      <label>Adresse e-mail<input name="email" type="email" autoComplete="off" required placeholder="camille@example.com" /></label>
      <label>Objet de la demande<select name="reason" required defaultValue=""><option value="" disabled>Choisir un motif</option><option>Première visite</option><option>Consultation de suivi</option><option>Renseignement</option></select></label>
      <div className={s.formRow}><label>Date souhaitée<input type="date" name="date" required min={today()} aria-describedby={dateError ? "dentala-date-error" : undefined} aria-invalid={Boolean(dateError)} onChange={() => setDateError("")} /></label><label>Préférence<select name="time" required defaultValue=""><option value="" disabled>Choisir</option><option>Matin</option><option>Après-midi</option><option>Sans préférence</option></select></label></div>
      {dateError && <p id="dentala-date-error" role="alert">{dateError}</p>}
      <label className={s.checkbox}><input type="checkbox" required />Je comprends qu’il s’agit d’une simulation sans réservation.</label><button className={s.button} type="submit">Simuler ma demande <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></button>
    </form>}
  </section>;
}

export default function DentalaDemo({ section }: { section: string }) {
  const [menu, setMenu] = useState(false);
  const home = section === "";
  return <div className={s.site}>
    <div className={s.demo}><span>CONCEPT KORIX · Cabinet fictif · Photos d’illustration</span><Link href="/realisations/clinique-dentala">Retour au projet <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link></div>
    <header className={s.header}><Link className={s.brand} href={base} aria-label="Dentala, accueil">dentala.</Link><button className={s.menu} aria-expanded={menu} aria-controls="dentala-navigation" onClick={() => setMenu(!menu)}>{menu ? "Fermer" : "Menu"}</button><nav id="dentala-navigation" className={`${s.nav} ${menu ? s.open : ""}`} aria-label="Navigation Dentala">{[["", "Accueil"], ["soins", "Nos soins"], ["cabinet", "Le cabinet"], ["rendez-vous", "Prendre rendez-vous"]].map(([slug, label]) => <Link key={slug} href={`${base}${slug ? `/${slug}` : ""}`} aria-current={section === slug ? "page" : undefined} onClick={() => setMenu(false)}>{label}{slug === "rendez-vous" && <span aria-hidden="true"> <ArrowUpRight aria-hidden="true" size={18} /></span>}</Link>)}</nav></header>
    {home && <>
      <section className={s.hero}><div className={s.heroCopy}><h1>Préparer votre<br />visite au cabinet.</h1><p>Première consultation, suivi ou question sur un soin : retrouvez les informations pour préparer votre demande de rendez-vous.</p><Link className={s.button} href={`${base}/rendez-vous`}>Prendre rendez-vous <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link></div><div className={s.heroImage}><img src={photos.room} alt="Salle de soins dentaires lumineuse, photographie d’illustration" fetchPriority="high" /></div></section>
      <section className={s.services}><div className={s.sectionHead}><h2>Consultations<br />et soins dentaires.</h2><p>Une information lisible pour préparer votre visite. Chaque situation nécessite l’évaluation d’un professionnel.</p></div><div className={s.serviceList}>{services.map((item) => <Link href={`${base}/soins`} key={item.title}><div><h3>{item.title}</h3><p>{item.text}</p></div><span className={s.arrow} aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link>)}</div></section>
      <section className={s.split}><div className={s.photo}><img src={photos.care} loading="lazy" alt="Matériel et environnement de soins dentaires, illustration" /></div><div><h2>La première consultation.</h2><p>Un premier rendez-vous permettrait de préciser votre demande et d’échanger avec le praticien. Voici les sujets présentés dans ce parcours de démonstration.</p><dl className={s.visitDetails}><div><dt>Votre demande</dt><dd>Le motif de la visite et les questions que vous souhaitez poser.</dd></div><div><dt>Les explications</dt><dd>Le déroulement de la consultation et les étapes proposées par le professionnel.</dd></div><div><dt>La suite</dt><dd>Les modalités du suivi et le devis, lorsqu’un soin est envisagé.</dd></div></dl><Link className={s.textLink} href={`${base}/cabinet`}>Découvrir le cabinet <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link></div></section>
      <section className={s.closing}><h2>Demander un rendez-vous.</h2><p>Choisissez un motif, une date et votre préférence horaire dans le formulaire de démonstration.</p><Link className={s.button} href={`${base}/rendez-vous`}>Prendre rendez-vous <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link></section>
    </>}
    {section === "soins" && <><section className={s.innerHero}><h1>Consultations<br />et soins présentés.</h1><p>Cette présentation illustre l’offre d’un cabinet fictif. Elle ne constitue pas un diagnostic ni une recommandation de traitement.</p><img src={photos.detail} alt="Environnement dentaire, photographie d’illustration" fetchPriority="high" /></section><section className={s.careDetails}>{services.map((item) => <article key={item.title}><h2>{item.title}</h2><p>{item.text}</p><h3>Le temps d’un échange</h3><p>Le rendez-vous permettrait de recueillir votre demande et de vous présenter les étapes possibles. Les modalités, les honoraires et les éventuelles alternatives seraient abordés avec le praticien.</p><Link className={s.textLink} href={`${base}/rendez-vous`}>Découvrir la demande de rendez-vous <ArrowUpRight aria-hidden="true" size={18} /></Link></article>)}</section><section className={s.faq}><h2>Avant votre visite</h2><details><summary>Comment se déroule une première visite ?</summary><p>Dans ce parcours illustratif, la première visite débute par un échange sur votre demande, suivi des explications du professionnel. La prise de contact sur ce site reste une simulation.</p></details><details><summary>Puis-je connaître le tarif d’un soin ?</summary><p>Aucun tarif médical n’est proposé par ce cabinet fictif. Dans un cabinet réel, les honoraires et le devis sont à demander directement au professionnel concerné.</p></details><details><summary>Puis-je réserver un véritable rendez-vous ici ?</summary><p>Non. Cette démonstration KORIX présente une interface de réservation ; elle ne transmet aucune demande.</p></details></section></>}
    {section === "cabinet" && <><section className={s.innerHero}><h1>Le cabinet Dentala.</h1><p>Ce cabinet fictif présente une salle de consultation et un parcours de prise de contact. Les photographies illustrent le projet ; elles ne représentent pas un établissement Dentala existant.</p><img src={photos.room} alt="Salle de consultation dentaire utilisée pour illustrer le concept" fetchPriority="high" /></section><section className={s.split}><div><h2>Le déroulement d’une visite.</h2><p>Le parcours imaginé commence par le motif du rendez-vous, puis les explications du praticien. Les questions, les modalités des soins et les étapes suivantes sont abordées avant de décider.</p><p>Aucune équipe médicale, adresse ou qualification professionnelle n’est représentée ici. Les photographies sont des illustrations, pas les locaux d’un cabinet Dentala existant.</p><Link className={s.textLink} href={`${base}/soins`}>Explorer les soins présentés <ArrowUpRight aria-hidden="true" size={18} /></Link></div><div className={s.photo}><img src={photos.detail} loading="lazy" alt="Détail d’un espace de soins, illustration du concept" /></div></section><section className={s.closing}><h2>Préparer votre demande.</h2><p>Demande de contact, échange, explications : explorez le début du parcours dans notre formulaire de démonstration.</p><Link className={s.button} href={`${base}/rendez-vous`}>Prendre rendez-vous <ArrowUpRight aria-hidden="true" size={18} /></Link></section></>}
    {section === "rendez-vous" && <Appointment />}
    <footer className={s.footer}><Link href={base} className={s.brand}>dentala.</Link><p>Un concept de cabinet dentaire par KORIX.<br />Aucun service de santé n’est proposé sur ce site.</p><div><Link href={`${base}/soins`}>Nos soins</Link><Link href={`${base}/cabinet`}>Le cabinet</Link><Link href="/realisations/clinique-dentala">Le projet KORIX <ArrowUpRight aria-hidden="true" size={18} /></Link></div><small>Photographies d’illustration : Unsplash · Démonstration fictive</small></footer>
  </div>;
}

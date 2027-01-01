"use client";

import { SimulationForm } from "./SimulationForm";

/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { currentCalendarDate, useCurrentCalendarDate } from "./useCurrentCalendarDate";
import s from "./DentalaDemo.module.css";

const base = "/demo/dentala";
const photos = {
  room: "/assets/demos/photo-1629909613654-28e377c37b09.webp",
  care: "/assets/demos/photo-1606811971618-4486d14f3f99.webp",
  detail: "/assets/demos/photo-1609840114035-3c981b782dfe.webp",
};
const visitStages = [
  {
    title: "L’arrivée au cabinet",
    note: "Lila vous accueille depuis le square. Dans ce scénario, l’entrée et la salle de consultation se trouvent de plain-pied.",
    image: "/assets/demos/dentala-accueil.webp",
    alt: "Illustration de deux personnes en conversation au cabinet fictif",
  },
  {
    title: "L’entretien en salle",
    note: "Vous exposez le motif de votre visite et vos questions. Selon la demande, le professionnel vous explique le déroulement de la consultation et demande votre accord avant de poursuivre.",
    image: photos.room,
    alt: "Salle de consultation avec un fauteuil dentaire",
  },
  {
    title: "Les prochaines étapes",
    note: "Avant de repartir, vous pouvez demander que l’on reprenne les étapes proposées, la durée de suivi et les modalités d’un éventuel devis.",
    image: photos.care,
    alt: "Espace et matériel de soins dentaires",
  },
];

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
  const minDate = useCurrentCalendarDate();
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const date = String(new FormData(form).get("date") || "");
    if (date < currentCalendarDate()) { setDateError("Choisissez une date à partir d’aujourd’hui."); form.querySelector<HTMLInputElement>('[name="date"]')?.focus(); return; }
    setDateError(""); setSent(true);
  }
  return <section className={s.appointment} id="premiere-visite">
    <div><h1>Demande de<br />rendez-vous.</h1><p>Choisissez vos préférences pour découvrir le parcours de demande de rendez-vous.</p><div className={s.notice}><strong>Vous êtes dans une démonstration.</strong><p>Aucun cabinet n’est contacté, aucune donnée n’est transmise et aucun créneau n’est réservé. N’indiquez aucune information médicale.</p></div><p className={s.small}>Pour un besoin de santé réel, contactez un professionnel de santé. Ce site fictif ne propose ni consultation ni conseil médical.</p></div>
    {sent ? <div ref={statusRef} className={s.success} role="status" tabIndex={-1}><span aria-hidden="true"><Check aria-hidden="true" size={30} /></span><h2>Simulation terminée.</h2><p>Votre demande de démonstration a été validée localement. Aucun rendez-vous n’a été pris et aucun message n’a été envoyé.</p><button className={s.button} onClick={() => setSent(false)}>Recommencer la démonstration</button></div> : <SimulationForm className={s.form} onSubmit={submit}>
      <h2>Demande de démonstration</h2><p>Utilisez des coordonnées fictives.</p>
      <label>Votre nom<input autoComplete="off" defaultValue="Camille Exemple" required maxLength={100} placeholder="Camille Exemple" /></label>
      <label>Adresse e-mail<input type="email" autoComplete="off" defaultValue="camille@example.com" required placeholder="camille@example.com" /></label>
      <label>Objet de la demande<select name="reason" required defaultValue="" ref={field => { if (field && !field.value && location.hash === "#premiere-visite") field.value = "Première visite"; }}><option value="" disabled>Choisir un motif</option><option>Première visite</option><option>Consultation de suivi</option><option>Renseignement</option></select></label>
      <div className={s.formRow}><label>Date souhaitée<input type="date" name="date" required min={minDate} aria-describedby={dateError ? "dentala-date-error" : undefined} aria-invalid={Boolean(dateError)} onChange={() => setDateError("")} /></label><label>Préférence<select name="time" required defaultValue=""><option value="" disabled>Choisir</option><option>Matin</option><option>Après-midi</option><option>Sans préférence</option></select></label></div>
      {dateError && <p id="dentala-date-error" role="alert">{dateError}</p>}
      <label className={s.checkbox}><input type="checkbox" required />Je comprends qu’il s’agit d’une simulation sans réservation.</label><button className={s.button} type="submit">Simuler ma demande <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></button>
    </SimulationForm>}
  </section>;
}

function FirstVisit() {
  const [active, setActive] = useState(0);
  const stage = visitStages[active];
  return (
    <section className={s.visit} aria-labelledby="first-visit-title">
      <div>
        <h2 id="first-visit-title">Votre première visite</h2>
        <ol className={s.visitSteps}>
          {visitStages.map(({ title }, index) => (
            <li key={title}>
              <button type="button" aria-pressed={index === active} aria-controls="dentala-visit-stage" onClick={() => setActive(index)}>
                <span>{index + 1}.</span> {title}
              </button>
            </li>
          ))}
        </ol>
        <p id="dentala-visit-stage" aria-live="polite">{stage.note}</p>
        <button type="button" className={s.visitNext} onClick={() => setActive((active + 1) % visitStages.length)}>
          {active < visitStages.length - 1 ? `Continuer · ${visitStages[active + 1].title}` : "Revoir l’arrivée au cabinet"}
          <ArrowUpRight aria-hidden="true" size={16} />
        </button>
        <Link className={`${s.button} ${s.visitAction}`} href={`${base}/rendez-vous#premiere-visite`}>Simuler une première visite <ArrowUpRight aria-hidden="true" size={18} /></Link>
      </div>
      <figure key={stage.title} className={s.visitIllustration}>
        <img src={stage.image} alt={stage.alt} loading="lazy" decoding="async" />
        <figcaption>{stage.title} · Illustration du cabinet fictif</figcaption>
      </figure>
    </section>
  );
}

function Welcome() {
  return (
    <section className={s.welcome} id="equipe">
      <div>
        <h2>Qui vous accueille ?</h2>
        <p>Les trois personnages de ce cabinet fictif vous accompagnent tout au long de la visite.</p>
        <dl>
          <dt>Lila</dt><dd>Accueil et choix du créneau</dd>
          <dt>Nour</dt><dd>Préparation de la salle</dd>
          <dt>Lou</dt><dd>Entretien de première visite</dd>
        </dl>
      </div>
      <div>
        <h2>Venir au cabinet</h2>
        <p>Du lundi au vendredi de 9 h à 18 h, sur rendez-vous.</p>
        <svg viewBox="0 0 360 156" role="img" aria-label="Plan fictif du parcours depuis le tram du square">
          <rect width="360" height="156" fill="#d2e6d7" />
          <g stroke="#f7faf4" strokeWidth="14" fill="none">
            <path d="M-5 110L365 62M-5 64L365 16M92 -10L116 170M220 -10L244 170M320 -10L344 170" />
          </g>
          <path d="M55 103L235 79L228 36" stroke="#215b50" strokeWidth="3" strokeDasharray="5 5" fill="none" />
          <circle cx="55" cy="103" r="6" fill="#215b50" />
          <path d="M228 40Q204 15 228 10Q252 15 228 40Z" fill="#215b50" />
          <g fontSize="14" fill="#153d36"><text x="20" y="134">Tram du square</text><text x="246" y="28">Dentala</text></g>
        </svg>
        <small>Plan et horaires imaginaires · Accès de plain-pied par le square.</small>
      </div>
    </section>
  );
}

export default function DentalaDemo({ section }: { section: string }) {
  const [menu, setMenu] = useState(false);
  const home = section === "";
  return <div className={s.site}>
    <div className={s.demo}><span>Cabinet fictif · Illustrations</span><Link href="/realisations/clinique-dentala">Retour à KORIX <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link></div>
    <header className={s.header}><Link className={s.brand} href={base} aria-label="Dentala, accueil"><svg width="35" height="30" viewBox="0 0 36 32" aria-hidden="true"><path fill="currentColor" d="M2 14A16 16 0 0 0 34 14Q18 24 2 14Z"/><circle cx="18" cy="8" r="7" fill="#65ae96"/></svg>dentala.</Link><button className={s.menu} aria-expanded={menu} aria-controls="dentala-navigation" onClick={() => setMenu(!menu)}>{menu ? "Fermer" : "Menu"}</button><nav id="dentala-navigation" className={`${s.nav} ${menu ? s.open : ""}`} aria-label="Navigation Dentala">{[["", "Accueil"], ["soins", "Nos soins"], ["cabinet", "Le cabinet"], ["rendez-vous", "Prendre rendez-vous"]].map(([slug, label]) => <Link key={slug} href={`${base}${slug ? `/${slug}` : ""}`} aria-current={section === slug ? "page" : undefined} onClick={() => setMenu(false)}>{label}{slug === "rendez-vous" && <span aria-hidden="true"> <ArrowUpRight aria-hidden="true" size={18} /></span>}</Link>)}</nav></header>
    {home && <>
      <section className={s.hero}><div className={s.heroCopy}><h1>Le fauteuil<br />peut attendre.</h1><p>Une première visite au cabinet dentaire commence par vos questions. Découvrez l’équipe et les étapes du rendez-vous.</p><Link className={s.button} href={`${base}/rendez-vous`}>Prendre rendez-vous <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link><Link className={s.meet} href={`${base}/cabinet#equipe`}>L’équipe et les horaires</Link></div><div className={s.heroImage}><img src="/assets/demos/dentala-accueil.webp" alt="Illustration d’une première conversation entre une patiente et la praticienne fictive" fetchPriority="high" /></div></section>
      <section className={s.services}><div className={s.sectionHead}><h2>Consultations<br />et soins dentaires.</h2><p>Une information lisible pour préparer votre visite. Chaque situation nécessite l’évaluation d’un professionnel.</p></div><div className={s.serviceList}>{services.map((item) => <Link href={`${base}/soins`} key={item.title}><div><h3>{item.title}</h3><p>{item.text}</p></div><span className={s.arrow} aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link>)}</div></section>
      <section className={s.split}><div className={s.photo}><img src={photos.care} loading="lazy" alt="Matériel et environnement de soins dentaires, illustration" /></div><div><h2>La première consultation.</h2><p>Un premier rendez-vous permettrait de préciser votre demande et d’échanger avec le praticien. Voici les sujets présentés dans ce parcours de démonstration.</p><dl className={s.visitDetails}><div><dt>Votre demande</dt><dd>Le motif de la visite et les questions que vous souhaitez poser.</dd></div><div><dt>Les explications</dt><dd>Le déroulement de la consultation et les étapes proposées par le professionnel.</dd></div><div><dt>La suite</dt><dd>Les modalités du suivi et le devis, lorsqu’un soin est envisagé.</dd></div></dl><Link className={s.textLink} href={`${base}/cabinet`}>Découvrir le cabinet <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link></div></section>
      <section className={s.closing}><h2>Demander un rendez-vous.</h2><p>Choisissez un motif, une date et votre préférence horaire dans le formulaire de démonstration.</p><Link className={s.button} href={`${base}/rendez-vous`}>Prendre rendez-vous <span aria-hidden="true"><ArrowUpRight aria-hidden="true" size={18} /></span></Link></section>
    </>}
    {section === "soins" && <><section className={s.innerHero}><h1>Consultations<br />et soins présentés.</h1><p>Cette présentation illustre l’offre d’un cabinet fictif. Elle ne constitue pas un diagnostic ni une recommandation de traitement.</p><img src={photos.detail} alt="Environnement dentaire, photographie d’illustration" fetchPriority="high" /></section><section className={s.careDetails}>{services.map((item) => <article key={item.title}><h2>{item.title}</h2><p>{item.text}</p><h3>Le temps d’un échange</h3><p>Le rendez-vous permettrait de recueillir votre demande et de vous présenter les étapes possibles. Les modalités, les honoraires et les éventuelles alternatives seraient abordés avec le praticien.</p><Link className={s.textLink} href={`${base}/rendez-vous`}>Découvrir la demande de rendez-vous <ArrowUpRight aria-hidden="true" size={18} /></Link></article>)}</section><section className={s.faq}><h2>Avant votre visite</h2><details><summary>Comment se déroule une première visite ?</summary><p>Dans ce parcours illustratif, la première visite débute par un échange sur votre demande, suivi des explications du professionnel. La prise de contact sur ce site reste une simulation.</p></details><details><summary>Puis-je connaître le tarif d’un soin ?</summary><p>Aucun tarif médical n’est proposé par ce cabinet fictif. Dans un cabinet réel, les honoraires et le devis sont à demander directement au professionnel concerné.</p></details><details><summary>Puis-je réserver un véritable rendez-vous ici ?</summary><p>Non. Cette démonstration KORIX présente une interface de réservation ; elle ne transmet aucune demande.</p></details></section></>}
    {section === "cabinet" && <><section className={s.innerHero}><h1>Le cabinet Dentala.</h1><p>Ce cabinet fictif présente une salle de consultation et un parcours de prise de contact. Les photographies illustrent le projet ; elles ne représentent pas un établissement Dentala existant.</p><img src={photos.room} alt="Salle de consultation dentaire utilisée pour illustrer le concept" fetchPriority="high" /></section><FirstVisit /><Welcome /><section className={s.closing}><h2>Préparer votre demande.</h2><p>Demande de contact, échange, explications : explorez le début du parcours dans notre formulaire de démonstration.</p><Link className={s.button} href={`${base}/rendez-vous`}>Prendre rendez-vous <ArrowUpRight aria-hidden="true" size={18} /></Link></section></>}
    {section === "rendez-vous" && <Appointment />}
    <footer className={s.footer}><Link href={base} className={s.brand}>dentala.</Link><p>Un concept de cabinet dentaire par KORIX.<br />Aucun service de santé n’est proposé sur ce site.</p><div><Link href={`${base}/soins`}>Nos soins</Link><Link href={`${base}/cabinet`}>Le cabinet</Link><Link href="/realisations/clinique-dentala">Le projet KORIX <ArrowUpRight aria-hidden="true" size={18} /></Link></div><small>Photographies d’illustration : Unsplash · Démonstration fictive</small></footer>
  </div>;
}

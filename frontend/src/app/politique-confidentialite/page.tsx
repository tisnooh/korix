import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Politique de confidentialité",
  description: "Traitement des données personnelles et gestion du consentement sur le site KORIX.",
  alternates: { canonical: "/politique-confidentialite" },
};

export default function PrivacyPage() {
  return (
    <article className="legal-page container">
      <p className="eyebrow"><span /> Vos données</p>
      <h1>Politique de confidentialité</h1>
      <p className="legal-updated">Dernière mise à jour : 30 décembre 2026.</p>

      <section>
        <h2>Données collectées</h2>
        <p>
          Le formulaire peut recueillir votre nom, votre entreprise, votre adresse e-mail, votre téléphone si vous le fournissez,
          ainsi que les informations relatives à votre projet, son budget et son calendrier.
        </p>
      </section>

      <section>
        <h2>Finalité et base légale</h2>
        <p>
          Ces informations servent exclusivement à analyser votre demande, vous répondre et préparer un éventuel échange commercial.
          Le traitement repose sur votre consentement, que vous donnez explicitement avant l’envoi du formulaire.
        </p>
      </section>

      <section>
        <h2>Destinataires et durée de conservation</h2>
        <p>
          Les données sont accessibles à KORIX après l’envoi du message. Quand le formulaire prépare un courriel, votre logiciel ou service de messagerie
          l’achemine une fois que vous avez confirmé son envoi. Si l’envoi direct depuis le site est activé, le message transite par Resend.
          KORIX supprime les échanges au plus tard trois ans après
          le dernier contact, sauf obligation légale ou relation contractuelle en cours. Ces informations ne sont ni revendues ni utilisées
          pour une inscription automatique à une newsletter.
        </p>
      </section>

      <section>
        <h2>Mesure d’audience</h2>
        <p>
          L’outil de mesure d’audience n’est chargé qu’après votre accord. Le refus n’empêche aucune fonctionnalité du site.
          L’enregistrement de session est désactivé. Votre choix est enregistré localement dans votre navigateur et peut être effacé en supprimant les données du site.
        </p>
      </section>

      <section>
        <h2>Vos droits</h2>
        <p>
          Vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou la portabilité de vos données, et retirer votre consentement.
          Adressez votre demande via le <Link href="/contact">formulaire de contact</Link> en précisant qu’elle concerne vos données personnelles.
        </p>
      </section>

      <section>
        <h2>Sécurité</h2>
        <p>
          Le formulaire valide la saisie dans le navigateur. La préparation du courriel se fait sur votre appareil.
          En mode d’envoi direct, le site sécurise et vérifie la demande côté serveur par une connexion chiffrée.
        </p>
      </section>
    </article>
  );
}

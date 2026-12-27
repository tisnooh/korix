import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export function Mission() {
  return (
    <section className="studio-mission" id="mission" aria-labelledby="mission-title">
      <div className="container studio-mission-layout">
        <h2 id="mission-title">À la livraison, le site est à vous.</h2>
        <div>
          <p>Vous savez ce qui sera réalisé avant de commencer. Vous voyez le site avant sa mise en ligne. Après validation, vous récupérez les accès et les éléments du site.</p>
          <Link className="studio-index-link" href="/a-propos">Notre façon de travailler <ArrowUpRight aria-hidden="true" size={19} /></Link>
        </div>
      </div>
    </section>
  );
}

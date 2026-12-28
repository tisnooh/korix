import Link from "next/link";
import styles from "./Compare.module.css";

export default function Compare({ site, before }: { site: string; before: boolean }) {
  const path = "/demo/" + site;
  return <aside className={styles.bar} aria-label="Comparer les versions">
    <Link href={"/realisations/" + site}>← KORIX · Concept fictif</Link>
    <div role="group" aria-label="Version du site">
      <Link aria-current={before ? "page" : undefined} href={path + "/avant"}>Avant</Link>
      <Link aria-current={!before ? "page" : undefined} href={path}>Après</Link>
    </div>
    <Link href="/realisations">Toutes les réalisations ↗</Link>
  </aside>;
}

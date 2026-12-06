import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { demos, getDemo } from "@/lib/demos";
import AuroraDemo from "@/components/demos/AuroraDemo";
import DentalaDemo from "@/components/demos/DentalaDemo";
import NocturneDemo from "@/components/demos/NocturneDemo";
import LuminanceDemo from "@/components/demos/LuminanceDemo";
import "./demo.css";
import "./fonts.css";

type Props = { params: Promise<{ site: string; section?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return demos.flatMap(demo => demo.sections.map(section => ({ site: demo.site, section: section ? [section] : [] })));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, section } = await params;
  const demo = getDemo(site);
  if (!demo) return {};
  const path = `/demo/${site}${section?.length ? `/${section.join("/")}` : ""}`;
  const image = `/assets/demos/${site === "aurora" ? "photo-1414235077428-338989a2e8c0" : site === "dentala" ? "photo-1629909613654-28e377c37b09" : site === "nocturne" ? "photo-1600607687939-ce8a6c25118c" : "photo-1540555700478-4be289fbecef"}.webp`;
  return {
    title: { absolute: `${demo.name} — ${demo.category} · Démonstration KORIX` },
    description: `Parcourez le site de démonstration ${demo.name}, concept fictif de ${demo.category.toLowerCase()} réalisé par KORIX. Aucune demande réelle n’est enregistrée.`,
    alternates: { canonical: path },
    icons: { icon: [{ url: `/assets/demos/${site}.svg`, type: "image/svg+xml" }] },
    openGraph: { title: `${demo.name} · Concept KORIX`, description: `Site de démonstration fictif : ${demo.category.toLowerCase()}.`, images: [{ url: image, width: 1600, height: 1000 }], url: path, siteName: demo.name },
    twitter: { card: "summary_large_image", title: `${demo.name} · Concept KORIX`, description: `Site fictif de ${demo.category.toLowerCase()}.`, images: [image] },
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    other: { "site-kind": "other", "page-type": site === "dentala" || site === "nocturne" ? "service" : "place" },
  };
}
export default async function DemoPage({ params }: Props) {
  const { site, section = [] } = await params;
  const demo = getDemo(site);
  const current = section.join("/");
  if (!demo || !demo.sections.some(item => item === current)) notFound();
  return <div data-demo-site={site}>
    {site === "aurora" ? <AuroraDemo section={current} /> :
      site === "dentala" ? <DentalaDemo section={current} /> :
      site === "nocturne" ? <NocturneDemo section={current} /> : <LuminanceDemo section={current} />}
  </div>;
}

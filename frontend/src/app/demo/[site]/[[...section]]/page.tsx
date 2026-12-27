import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { routes, getDemo } from "@/lib/demos";
import AuroraDemo from "@/components/demos/AuroraDemo";
import DentalaDemo from "@/components/demos/DentalaDemo";
import NocturneDemo from "@/components/demos/NocturneDemo";
import LuminanceDemo from "@/components/demos/LuminanceDemo";
import { getProject } from "@/lib/projects";
import "./demo.css";
import "./fonts.css";

const experiences: Record<string, () => Promise<{ default: React.ComponentType<{ before: boolean }> }>> = {
  pistonelle: () => import("@/components/demos/shops/Auto"),
  tramevive: () => import("@/components/demos/shops/Mode"),
  brumeor: () => import("@/components/demos/shops/Parfum"),
  pliheure: () => import("@/components/demos/launch/Software"),
  veltrek: () => import("@/components/demos/launch/Sport"),
  pierreligne: () => import("@/components/demos/refontes/Building"),
  ansebrune: () => import("@/components/demos/refontes/Hotel"),
};

type Props = { params: Promise<{ site: string; section?: string[] }> };
export const dynamicParams = false;
export function generateStaticParams() {
  return routes.flatMap(demo => demo.sections.map(section => ({ site: demo.site, section: section ? [section] : [] })));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { site, section } = await params;
  const demo = getDemo(site);
  if (!demo) return {};
  const path = `/demo/${site}${section?.length ? `/${section.join("/")}` : ""}`;
  const image = getProject(demo.project)!.image;
  return {
    title: { absolute: `${demo.name} — ${demo.category} · Démonstration KORIX` },
    description: `Parcourez le site de démonstration ${demo.name}, concept fictif de ${demo.category.toLowerCase()} réalisé par KORIX. Aucune demande réelle n’est enregistrée.`,
    alternates: { canonical: path },
    icons: { icon: [{ url: `/assets/demos/${site}.svg`, type: "image/svg+xml" }] },
    openGraph: { title: `${demo.name} · Concept KORIX`, description: `Site de démonstration fictif : ${demo.category.toLowerCase()}.`, images: [{ url: image, width: 1408, height: 768 }], url: path, siteName: demo.name },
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
  const notice = <noscript>Activez JavaScript pour essayer les interactions simulées.</noscript>;
  const newSite = experiences[site];
  if (newSite) {
    const { default: Experience } = await newSite();
    return <div data-demo-site={site}>{notice}<Experience before={current === "avant"} /></div>;
  }
  return <div data-demo-site={site}>{notice}
    {site === "aurora" ? <AuroraDemo section={current} /> :
      site === "dentala" ? <DentalaDemo section={current} /> :
      site === "nocturne" ? <NocturneDemo section={current} /> :
      site === "aurora-luminance" ? <LuminanceDemo section={current} /> : notFound()}
  </div>;
}

"use client";

import { usePathname } from "next/navigation";
import { ConsentManager } from "@/components/ConsentManager";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";

export function SiteChrome({ children }: { children: React.ReactNode }) {
  const demo = usePathname().startsWith("/demo/");
  return <>
    {!demo && <Header />}
    <main id="main-content" className={demo ? undefined : "studio-main"}>{children}</main>
    {!demo && <><Footer /><ConsentManager /></>}
  </>;
}

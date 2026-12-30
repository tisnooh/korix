import { ContactOutro } from "@/components/ContactSection";
import { Hero } from "@/components/Hero";
import { Mission } from "@/components/Mission";
import { Portfolio } from "@/components/Portfolio";
import { Process } from "@/components/Process";
import { Services } from "@/components/Services";
import { services } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "KORIX",
    url: siteConfig.url,
    description: siteConfig.description,
    areaServed: "France",
    availableLanguage: "fr",
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Création de sites internet",
      itemListElement: services.map((service) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: service.title } })),
    },
  };

  return (
    <>
      <link rel="preload" href="/fonts/barlow-condensed-600.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <Hero />
      <Portfolio />
      <Services />
      <Mission />
      <Process />
      <ContactOutro />
    </>
  );
}

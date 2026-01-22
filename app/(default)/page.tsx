export const metadata = {
  title: "Luis Álvarez - Portafolio",
  description: "Portafolio profesional de Luis Álvarez, Programador y Analista de Sistemas",
};

import PageIllustration from "@/components/page-illustration";
import Hero from "@/components/hero-home";
import Features from "@/components/features";
import Cta from "@/components/cta";

export default function Home() {
  return (
    <>
      <PageIllustration />
      <Hero />
      <Features />
      {/* Puedes dejar el CTA si quieres una sección de "Contáctame" al final, 
          o borrarlo si prefieres que termine con las Aptitudes como en tu HTML original */}
      <Cta />
    </>
  );
}
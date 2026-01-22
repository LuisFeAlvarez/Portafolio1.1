export const metadata = {
  title: "Sobre Mí - Luis Álvarez",
  description: "Conoce más sobre la trayectoria y habilidades de Luis Álvarez",
};

import PageIllustration from "@/components/page-illustration";

export default function SobreMi() {
  return (
    <>
      <PageIllustration />
      <section className="relative">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="pb-12 pt-32 md:pb-20 md:pt-40">
            {/* Encabezado de la página */}
            <div className="max-w-3xl pb-12 text-left md:pb-16">
              <h1 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-5 font-nacelle text-4xl font-semibold text-transparent md:text-5xl">
                Sobre Mí
              </h1>
              <div className="space-y-6 text-lg text-indigo-200/65">
                <p>
                  Soy una persona proactiva, organizada y responsable, con gran capacidad de adaptación y disposición para trabajar en equipo. Me destaco por mi facilidad de aprendizaje y mi compromiso con la excelencia en cada proyecto que emprendo.
                </p>
                <p>
                  Cuento con experiencia y conocimientos sólidos en la metodología SCRUM, lo que me permite gestionar proyectos de manera ágil, priorizando la entrega de valor y la mejora continua en el desarrollo de software.
                </p>
              </div>
            </div>

            {/* Bloque decorativo de "Mis Valores" */}
            <div className="grid gap-8 md:grid-cols-3">
              <div className="rounded-2xl bg-gray-900/50 p-6 border border-indigo-500/10">
                <h3 className="text-white font-semibold mb-2">Proactividad</h3>
                <p className="text-sm text-indigo-200/50">Siempre busco soluciones antes de que aparezcan los problemas.</p>
              </div>
              <div className="rounded-2xl bg-gray-900/50 p-6 border border-indigo-500/10">
                <h3 className="text-white font-semibold mb-2">Organización</h3>
                <p className="text-sm text-indigo-200/50">Planificación meticulosa para cumplir con los plazos y objetivos.</p>
              </div>
              <div className="rounded-2xl bg-gray-900/50 p-6 border border-indigo-500/10">
                <h3 className="text-white font-semibold mb-2">Agilidad</h3>
                <p className="text-sm text-indigo-200/50">Mentalidad SCRUM para adaptarme a cambios rápidos y eficientes.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
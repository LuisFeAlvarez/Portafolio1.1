import Image from "next/image";
import BlurredShapeGray from "@/public/images/blurred-shape-gray.svg";
import BlurredShape from "@/public/images/blurred-shape.svg";
import FeaturesImage from "@/public/images/features.png";

export default function Features() {
  return (
    <section className="relative">
      {/* Fondos decorativos (No tocar) */}
      <div className="pointer-events-none absolute left-1/2 top-0 -z-10 -mt-20 -translate-x-1/2" aria-hidden="true">
        <Image className="max-w-none" src={BlurredShapeGray} width={760} height={668} alt="Blurred shape" />
      </div>
      <div className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -mb-80 -translate-x-[120%] opacity-50" aria-hidden="true">
        <Image className="max-w-none" src={BlurredShape} width={760} height={668} alt="Blurred shape" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="border-t py-12 [border-image:linear-gradient(to_right,transparent,--theme(--color-slate-400/.25),transparent)1] md:py-20">
          
          {/* Encabezado de la sección */}
          <div className="mx-auto max-w-3xl pb-4 text-center md:pb-12">
            <div className="inline-flex items-center gap-3 pb-3 before:h-px before:w-8 before:bg-linear-to-r before:from-transparent before:to-indigo-200/50 after:h-px after:w-8 after:bg-linear-to-l after:from-transparent after:to-indigo-200/50">
              <span className="inline-flex bg-linear-to-r from-indigo-500 to-indigo-200 bg-clip-text text-transparent">
                Mi Especialidad
              </span>
            </div>
            <h2 className="animate-[gradient_6s_linear_infinite] bg-[linear-gradient(to_right,var(--color-gray-200),var(--color-indigo-200),var(--color-gray-50),var(--color-indigo-300),var(--color-gray-200))] bg-[length:200%_auto] bg-clip-text pb-4 font-nacelle text-3xl font-semibold text-transparent md:text-4xl">
              Mis Aptitudes
            </h2>
            <p className="text-lg text-indigo-200/65">
              Soluciones tecnológicas integrales enfocadas en el rendimiento, la escalabilidad y la experiencia del usuario.
            </p>
          </div>

          {/* Imagen central (puedes cambiar FeaturesImage por una foto tuya trabajando) */}
          <div className="flex justify-center pb-4 md:pb-12" data-aos="fade-up">
            <Image className="max-w-none" src={FeaturesImage} width={1104} height={384} alt="Features" />
          </div>

          {/* Tus 3 Aptitudes principales */}
          <div className="mx-auto grid max-w-sm gap-12 sm:max-w-none sm:grid-cols-2 md:gap-x-14 md:gap-y-16 lg:grid-cols-3">
            
            {/* Aptitud 1: Front-End */}
            <article>
              <svg xmlns="http://www.w3.org/2000/svg" className="mb-3 stroke-indigo-500" width={24} height={24} viewBox="0 0 24 24" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path stroke="none" d="M0 0h24v24H0z"/>
                <path d="M12 21a9 9 0 1 1 0 -18a9 8 0 0 1 9 8a4.5 4 0 0 1 -4.5 4h-2.5a2 2 0 0 0 -1 3.75a1.3 1.3 0 0 1 -1 2.25" />
                <circle cx="7.5" cy="10.5" r=".5" fill="currentColor" />
                <circle cx="12" cy="7.5" r=".5" fill="currentColor" />
                <circle cx="16.5" cy="10.5" r=".5" fill="currentColor" />
              </svg>
              <h3 className="mb-1 font-nacelle text-[1rem] font-semibold text-gray-200">
                Front-End
              </h3>
              <p className="text-indigo-200/65">
                Desarrollador Front-End especializado en los estándares web modernos: HTML5, CSS3 y JavaScript. Creo interfaces semánticas y eficientes. Para esta página tambien usé React y Next.js.
              </p>
            </article>

            {/* Aptitud 2: Back-End */}
            <article>
              <svg xmlns="http://www.w3.org/2000/svg" className="mb-3 stroke-indigo-500" width={24} height={24} viewBox="0 0 24 24" fill="none" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M3 5h6v14h-6z" />
                <path d="M12 9h10v7h-10z" />
                <path d="M14 19h6" />
                <path d="M17 16v3" />
                <path d="M6 13v.01" />
                <path d="M6 16v.01" />
              </svg>
              <h3 className="mb-1 font-nacelle text-[1rem] font-semibold text-gray-200">
                Back-End
              </h3>
              <p className="text-indigo-200/65">
                Especialista en desarrollo Back-End. Construyo con PHP y MySQL arquitecturas robustas y seguras para una gestión eficiente de datos. Tambien en trabajos academicos aprendí a usar Python.
              </p>
            </article>

            {/* Aptitud 3: Apps */}
            <article>
              <svg xmlns="http://www.w3.org/2000/svg" className="mb-3 stroke-indigo-500" width={24} height={24} viewBox="0 0 24 24" strokeWidth="1.5" fill="none" strokeLinecap="round" strokeLinejoin="round">
                <path stroke="none" d="M0 0h24v24H0z"/>
                <line x1="4" y1="10" x2="4" y2="16" />
                <line x1="20" y1="10" x2="20" y2="16" />
                <path d="M7 9h10v8a1 1 0 0 1 -1 1h-8a1 1 0 0 1 -1 -1v-8a5 5 0 0 1 10 0" />
                <line x1="8" y1="3" x2="9" y2="5" />
                <line x1="16" y1="3" x2="15" y2="5" />
                <line x1="9" y1="18" x2="9" y2="21" />
                <line x1="15" y1="18" x2="15" y2="21" />
              </svg>
              <h3 className="mb-1 font-nacelle text-[1rem] font-semibold text-gray-200">
                Apps
              </h3>
              <p className="text-indigo-200/65">
                Desarrollador de aplicaciones móviles intuitivas. Desarrolle algunos proyectos academicos en Android Studio. Creo soluciones que ofrecen una experiencia de usuario fluida.
              </p>
            </article>

          </div>
        </div>
      </div>
    </section>
  );
}
import Logo from "./logo";
import Image from "next/image";

export default function Footer() {
  return (
    <footer>
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6">
        {/* Ilustración de fondo - Usando ruta directa para evitar errores de TypeScript */}
        <div
          className="pointer-events-none absolute bottom-0 left-1/2 -z-10 -translate-x-1/2"
          aria-hidden="true"
        >
          <Image
            className="max-w-none"
            src="/images/footer-illustration.svg"
            width={1076}
            height={378}
            alt="Footer illustration"
          />
        </div>
        
        <div className="py-8 md:py-12">
          <div className="flex flex-col items-center justify-between gap-6 md:flex-row">
            
            {/* Logo y Copyright - Alineados a la izquierda en escritorio */}
            <div className="flex flex-col items-center gap-3 md:items-start">
              <Logo />
              <p className="text-sm text-indigo-200/65">
                © {new Date().getFullYear()} Luis Álvarez. Todos los derechos reservados.
              </p>
            </div>

            {/* La sección de botones sociales ha sido eliminada por completo */}

          </div>
        </div>
      </div>
    </footer>
  );
}
export default function Cta() {
  return (
    <section>
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gray-900 px-8 py-10 shadow-2xl md:px-12 md:py-16">
          {/* Brillo de fondo para que no se vea plano */}
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 -z-10 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"
            aria-hidden="true"
          />
          
          <div className="flex flex-col items-center">
            <div className="mb-8 text-center">
            </div>

            {/* El Video Arreglado */}
            <div className="relative w-full max-w-[900px] overflow-hidden rounded-2xl border border-white/10 shadow-lg">
              <video
                className="w-full"
                autoPlay
                loop
                muted
                playsInline
                poster="/images/hero-image-01.jpg"
              >
                <source src="/videos/video.mp4" type="video/mp4" />
                Tu navegador no soporta el video.
              </video>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
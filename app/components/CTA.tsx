export default function CTA() {
  return (
    <section className="py-32 px-10 border-t border-white/10">
      <div className="mx-auto max-w-5xl text-center">
        
        {/* Divider */}
        <div className="mx-auto mb-6 h-px w-24 bg-gradient-to-r from-primary to-accent" />

        <h2 className="text-4xl font-bold text-white leading-tight">
          ¿Listo para mejorar tu infraestructura?
        </h2>

        <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-gray-400">
          Agenda una conversación técnica con un arquitecto cloud para evaluar
          observabilidad, DevOps, seguridad, FinOps o estrategias de migración
          adaptadas a tu organización.
        </p>

        <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="/contact"
            className="rounded-lg bg-primary px-8 py-3 font-medium text-black hover:opacity-90 transition"
          >
            Hablar con un arquitecto
          </a>

          <a
            href="/services"
            className="rounded-lg border border-gray-700 px-8 py-3 text-white hover:border-primary transition"
          >
            Ver servicios
          </a>
        </div>
      </div>
    </section>
  );
}



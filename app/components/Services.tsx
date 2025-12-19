import ServiceCard from "./ServiceCard";

export default function Services() {
  return (
    <section className="py-32 px-10 border-t border-white/10">
      <div className="mx-auto max-w-6xl">
        
        {/* Divider visual */}
        <div className="mb-6 h-px w-24 bg-gradient-to-r from-primary to-accent" />

        <h2 className="text-4xl font-bold text-white">
          Servicios
        </h2>

        <p className="mt-4 max-w-3xl leading-relaxed text-gray-400">
          Ayudamos a organizaciones a diseñar, operar y optimizar infraestructuras
          cloud y on-premise seguras, observables y eficientes.
        </p>

        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <ServiceCard
            title="Observabilidad"
            description="Diseño e implementación de plataformas de monitoreo, logging y tracing para sistemas confiables."
          />

          <ServiceCard
            title="DevOps y Automatización"
            description="CI/CD, infraestructura como código y automatización de flujos para acelerar la entrega."
          />

          <ServiceCard
            title="Seguridad Cloud y On-Prem"
            description="Hardening, arquitecturas Zero Trust y evaluaciones de seguridad para entornos híbridos."
          />

          <ServiceCard
            title="FinOps y Auditoría de Costos"
            description="Visibilidad, optimización y gobernanza financiera para eficiencia en la nube."
          />

          <ServiceCard
            title="Assessment de Migración"
            description="Evaluación técnica y planificación de migración desde plataformas legacy u on-premise."
          />

          <ServiceCard
            title="Capacitación Técnica"
            description="Entrenamiento práctico en Kubernetes, cloud, observabilidad y prácticas DevOps."
          />
        </div>
      </div>
    </section>
  );
}


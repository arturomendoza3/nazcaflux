import CTA from "../components/CTA";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-background px-10 py-24">
      <div className="mx-auto max-w-5xl">

        {/* Intro */}
        <h1 className="text-4xl font-bold text-white">
          Servicios de NascaFlux
        </h1>

        <p className="mt-6 text-lg text-gray-400">
          Ayudamos a organizaciones en Latinoamérica a diseñar, operar y optimizar
          infraestructura cloud y on-premise de forma segura, observable y eficiente.
        </p>

        {/* Observabilidad */}
        <section className="mt-20">
          <h2 className="text-2xl font-semibold text-white">
            Observabilidad
          </h2>
          <p className="mt-4 text-gray-400">
            Diseño e implementación de plataformas de monitoreo, logging y tracing
            para garantizar alta disponibilidad, detección temprana de incidentes
            y análisis profundo del comportamiento de los sistemas.
          </p>
        </section>

        {/* DevOps */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-white">
            DevOps y Automatización
          </h2>
          <p className="mt-4 text-gray-400">
            Implementamos pipelines CI/CD, infraestructura como código (IaC) y
            automatización de flujos operativos para acelerar despliegues y reducir
            errores humanos.
          </p>
        </section>

        {/* Seguridad */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-white">
            Seguridad en Infraestructura
          </h2>
          <p className="mt-4 text-gray-400">
            Evaluación, hardening y diseño de arquitecturas seguras bajo principios
            de Zero Trust para entornos cloud, híbridos y on-premise.
          </p>
        </section>

        {/* FinOps */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-white">
            Auditoría FinOps
          </h2>
          <p className="mt-4 text-gray-400">
            Análisis de costos cloud, identificación de desperdicios, optimización
            del consumo y definición de modelos de gobierno financiero para la nube.
          </p>
        </section>

        {/* Migraciones */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-white">
            Assessment de Migración
          </h2>
          <p className="mt-4 text-gray-400">
            Evaluamos la preparación de tu organización para migraciones a la nube,
            definiendo estrategias realistas, riesgos técnicos y hojas de ruta claras.
          </p>
        </section>

        {/* Capacitación */}
        <section className="mt-16">
          <h2 className="text-2xl font-semibold text-white">
            Capacitación Técnica
          </h2>
          <p className="mt-4 text-gray-400">
            Entrenamientos prácticos y personalizados en Kubernetes, observabilidad,
            DevOps y buenas prácticas de infraestructura moderna.
          </p>
        </section>

      </div>

      {/* CTA final */}
      <CTA />
    </main>
  );
}

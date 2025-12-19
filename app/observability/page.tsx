export default function Observability() {
  return (
    <main className="min-h-screen px-10 py-24">
      <section className="mx-auto max-w-5xl">
        <h1 className="text-4xl font-bold text-primary">
          Observability
        </h1>

        <p className="mt-6 text-lg text-gray-400">
          Diseño, implementación y operación de plataformas de observabilidad
          para entornos cloud y on-premise.
        </p>

        <ul className="mt-8 space-y-3 text-gray-500">
          <li>• Centralización de logs, métricas y trazas</li>
          <li>• Prometheus, Grafana, OpenTelemetry, Elastic</li>
          <li>• SLOs, SLIs y alertamiento proactivo</li>
          <li>• Observabilidad para Kubernetes y microservicios</li>
        </ul>
      </section>
    </main>
  );
}

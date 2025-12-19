export default function Hero() {
  return (
    <section className="relative overflow-hidden py-40 px-10">
      <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/10 via-transparent to-accent/10" />

      <div className="mx-auto max-w-5xl">
        <h1 className="text-5xl font-bold leading-tight text-white">
          Engineering reliable cloud infrastructure
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-relaxed text-gray-400">
          Observability, DevOps, Security and FinOps for cloud and on-prem environments.
        </p>

        <div className="mt-10 flex gap-4">
          <a
            href="/contact"
            className="rounded-lg bg-primary px-6 py-3 font-medium text-black"
          >
            Habla con un arquitecto
          </a>

          <a
            href="/services"
            className="rounded-lg border border-gray-700 px-6 py-3 text-white"
          >
            Ver servicios
          </a>
        </div>
      </div>
    </section>
  );
}




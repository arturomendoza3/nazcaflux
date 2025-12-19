export default function ContactPage() {
  return (
    <main className="min-h-screen bg-background px-10 py-24">
      <div className="mx-auto max-w-3xl">

        {/* Intro */}
        <h1 className="text-4xl font-bold text-white">
          Contacto
        </h1>

        <p className="mt-6 text-gray-400">
          Cuéntanos brevemente tu necesidad y un arquitecto de NascaFlux
          se pondrá en contacto contigo.
        </p>

        {/* Formulario */}
        <form className="mt-12 space-y-6">

          <div>
            <label className="block text-sm text-gray-400">
              Nombre
            </label>
            <input
              type="text"
              className="mt-2 w-full rounded-md border border-gray-700 bg-surface px-4 py-3 text-white focus:border-primary focus:outline-none"
              placeholder="Tu nombre"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400">
              Correo electrónico
            </label>
            <input
              type="email"
              className="mt-2 w-full rounded-md border border-gray-700 bg-surface px-4 py-3 text-white focus:border-primary focus:outline-none"
              placeholder="correo@empresa.com"
            />
          </div>

          <div>
            <label className="block text-sm text-gray-400">
              Mensaje
            </label>
            <textarea
              rows={5}
              className="mt-2 w-full rounded-md border border-gray-700 bg-surface px-4 py-3 text-white focus:border-primary focus:outline-none"
              placeholder="Describe brevemente tu necesidad"
            />
          </div>

          <button
            type="submit"
            className="rounded-md bg-primary px-6 py-3 font-medium text-black hover:opacity-90 transition"
          >
            Enviar mensaje
          </button>
        </form>

        {/* Contacto alternativo */}
        <div className="mt-16 text-sm text-gray-500">
          O también puedes escribirnos directamente a{" "}
          <a
            href="mailto:contacto@nascaflux.com"
            className="text-primary hover:underline"
          >
            contacto@nascaflux.com
          </a>
        </div>

      </div>
    </main>
  );
}


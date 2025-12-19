export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-background/80 backdrop-blur px-10 py-16">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-4">
        
        {/* Marca */}
        <div>
          <h3 className="text-lg font-semibold text-white">
            NascaFlux
          </h3>
          <p className="mt-3 text-sm text-gray-400">
            Consultoría especializada en observabilidad, DevOps, automatización,
            seguridad y eficiencia financiera para infraestructura cloud y on-premise.
          </p>
        </div>

        {/* Servicios */}
        <div>
          <h4 className="text-sm font-semibold text-white">
            Servicios
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-400">
            <li>Observabilidad</li>
            <li>DevOps y Automatización</li>
            <li>Seguridad en Infraestructura</li>
            <li>Auditoría FinOps</li>
            <li>Assessment de Migración</li>
            <li>Capacitación Técnica</li>
          </ul>
        </div>

        {/* Navegación */}
        <div>
          <h4 className="text-sm font-semibold text-white">
            Navegación
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-400">
            <li>
              <a href="/" className="hover:text-primary">Inicio</a>
            </li>
            <li>
              <a href="/services" className="hover:text-primary">Servicios</a>
            </li>
            <li>
              <a href="/contact" className="hover:text-primary">Contacto</a>
            </li>
          </ul>
        </div>

        {/* Contacto */}
        <div>
          <h4 className="text-sm font-semibold text-white">
            Contacto
          </h4>
          <ul className="mt-3 space-y-2 text-sm text-gray-400">
            <li>Latinoamérica</li>
            <li>
              <a
                href="mailto:contacto@nascaflux.com"
                className="hover:text-primary"
              >
                contacto@nascaflux.com
              </a>
            </li>
          </ul>
        </div>

      </div>

      <div className="mt-12 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} NascaFlux. Todos los derechos reservados.
      </div>
    </footer>
  );
}

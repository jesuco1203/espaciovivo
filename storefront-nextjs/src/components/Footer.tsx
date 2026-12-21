import { SITE, whatsappUrl } from "@/lib/site";

export default function Footer() {
  return (
    <footer id="contacto" className="bg-[#1A1A1A] text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-8 mb-12">
          <div>
            <h3 className="title-font text-xl font-bold mb-4">Espacio Vivo</h3>
            <p className="text-gray-400 mb-4">
              Espejos, vidrio y estructuras metálicas a medida. Piezas hechas
              para espacios que se habitan.
            </p>
            <div className="flex space-x-4">
              <a
                href={SITE.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-slow"
                aria-label="Facebook de Espacio Vivo"
              >
                <i className="fab fa-facebook-f"></i>
              </a>
              <a
                href={SITE.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-slow"
                aria-label="Instagram de Espacio Vivo"
              >
                <i className="fab fa-instagram"></i>
              </a>
              <a
                href={whatsappUrl("Hola, quiero información sobre una pieza a medida.")}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-white transition-slow"
                aria-label="WhatsApp de Espacio Vivo"
              >
                <i className="fab fa-whatsapp"></i>
              </a>
            </div>
          </div>
          <div>
            <h4 className="font-bold mb-4">Tienda</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/catalogo"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Catálogo completo
                </a>
              </li>
              <li>
                <a
                  href="/cotizar"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Cotizar a medida
                </a>
              </li>
              <li>
                <a
                  href="/#productos"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Ver productos
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Especialidades</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/espejos-a-medida-lima"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Espejos a medida en Lima
                </a>
              </li>
              <li>
                <a
                  href="/mamparas-de-bano-lima"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Mamparas de baño en Lima
                </a>
              </li>
              <li>
                <a
                  href="/estructuras-metalicas-lima"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Estructuras metálicas
                </a>
              </li>
              <li>
                <a
                  href="/para-profesionales"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Para arquitectos e interioristas
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Información</h4>
            <ul className="space-y-2">
              <li>
                <a
                  href="/nosotros"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Sobre nosotros
                </a>
              </li>
              <li>
                <a
                  href="/guias"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Guías de medidas y precios
                </a>
              </li>
              <li>
                <a
                  href="/preguntas-frecuentes"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Preguntas frecuentes
                </a>
              </li>
              <li>
                <a
                  href="/envios-y-cobertura"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Envíos y cobertura
                </a>
              </li>
              <li>
                <a
                  href="/garantia"
                  className="text-gray-400 hover:text-white transition-slow"
                >
                  Garantía de 1 año
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Métodos de Pago</h4>
            <div className="flex flex-wrap gap-2 mb-4">
              <span className="inline-flex h-8 items-center rounded border border-white/20 px-2.5 text-[11px] font-semibold tracking-wide text-white/80">
                VISA
              </span>
              <span className="inline-flex h-8 items-center rounded border border-white/20 px-2.5 text-[11px] font-semibold tracking-wide text-white/80">
                MASTERCARD
              </span>
              <span className="inline-flex h-8 items-center rounded border border-white/20 px-2.5 text-[11px] font-semibold tracking-wide text-white/80">
                YAPE
              </span>
            </div>
            <h4 className="font-bold mb-4">Contacto</h4>
            <ul className="space-y-2 text-gray-400">
              <li className="flex items-start">
                <i className="fas fa-map-marker-alt mt-1 mr-3"></i>
                <span>
                  {SITE.addressLine}
                  <span className="block text-xs text-gray-500">
                    {SITE.coverage}
                  </span>
                </span>
              </li>
              <li className="flex items-center">
                <i className="fas fa-phone-alt mr-3"></i>
                <a
                  href={`tel:${SITE.phoneE164}`}
                  className="hover:text-white transition-slow"
                >
                  {SITE.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center">
                <i className="fas fa-envelope mr-3"></i>
                <a
                  href={`mailto:${SITE.email}`}
                  className="hover:text-white transition-slow"
                >
                  {SITE.email}
                </a>
              </li>
              <li className="flex items-center">
                <i className="fas fa-clock mr-3"></i>
                <span>{SITE.hours}</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-700 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 mb-4 md:mb-0">
            © 2026 Espacio Vivo. Todos los derechos reservados.
          </p>
          <div className="flex space-x-6">
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-slow"
            >
              Términos y condiciones
            </a>
            <a
              href="#"
              className="text-gray-400 hover:text-white transition-slow"
            >
              Política de privacidad
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

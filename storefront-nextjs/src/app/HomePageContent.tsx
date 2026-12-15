"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import HeroCinematic from "@/components/HeroCinematic";
import MainContent from "./MainContent";
import { useUI } from "@/context/UIContext";
import { SITE, whatsappUrl } from "@/lib/site";

interface Product {
  id: number;
  name: string;
  image_url: string | null;
  storage_key: string | null;
  product_images: { storage_key: string | null; image_url?: string | null }[];
  tag: string | null;
  category: string;
  variants: {
    id: number;
    price: number;
    color: string | null;
    size: string | null;
    image_url: string | null;
    storage_key?: string | null;
  }[];
}

interface HomePageContentProps {
  products: Product[];
}

export default function HomePageContent({ products }: HomePageContentProps) {
  const { activeSection } = useUI();
  return (
    <>
      <div className="scroll-progress" aria-hidden="true" />
      <HeroCinematic />
      <section className="product-section reveal">
        <div className="product-section-head">
          <h2 className="title-font">
            Piezas que <em>cambian</em> una habitación
          </h2>
          <p className="product-section-lead">
            Espejos, mamparas y estructuras metálicas a medida. Fabricación en
            Lima, con medidas a pedido y acabados que resisten la humedad.
          </p>
        </div>
      </section>
      <MainContent products={products} />

      {/* Sections previously in MainContent */}
      <div id="hidden-content">
      {activeSection === "nosotros" && (
        <section id="nosotros" className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row-reverse items-center md:items-start gap-8">
              <div className="w-full md:w-1/2 space-y-4">
                <h2 className="title-font text-3xl font-bold">
                  Fabricación a medida
                </h2>
                <p className="text-gray-600">
                  Desde 2010, nos especializamos en la fabricación de productos
                  decorativos y funcionales a medida. Mamparas, espejos y
                  estructuras metálicas creadas artesanalmente según tus
                  necesidades.
                </p>
                <p className="text-gray-600">
                  Ahora ampliamos nuestro catálogo con una línea de productos
                  estándar, manteniendo nuestra esencia de calidad y diseño
                  personalizado. Cada pieza es fabricada por nuestro equipo de
                  expertos artesanos.
                </p>
                <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4 text-left">
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-100 text-amber-500 rounded-full p-3">
                      <i className="fas fa-medal text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold">Calidad Garantizada</h4>
                      <p className="text-gray-600 text-sm">
                        Productos seleccionados
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-100 text-amber-500 rounded-full p-3">
                      <i className="fas fa-truck text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold">Envío Rápido</h4>
                      <p className="text-gray-600 text-sm">
                        Entrega en {SITE.delivery}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="bg-amber-100 text-amber-500 rounded-full p-3">
                      <i className="fas fa-headset text-xl"></i>
                    </div>
                    <div>
                      <h4 className="font-bold">Garantía</h4>
                      <p className="text-gray-600 text-sm">
                        {SITE.warranty} en tu pieza</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="relative w-full md:w-1/2 md:pl-8 aspect-[4/3] overflow-hidden rounded-2xl shadow-lg">
                <Image
                  src="/images/nosotros/nosotros.webp"
                  alt="Inspiración de interiorismo para espacios a medida"
                  fill
                  style={{ objectFit: "cover" }}
                  sizes="(min-width: 768px) 50vw, 100vw"
                  priority
                />
              </div>
            </div>
          </div>
        </section>
      )}
      <section className="py-16 bg-[#EFEBE3]">
        <div className="container mx-auto px-4">
          <h2 className="title-font text-3xl font-bold text-center mb-4">
            Especialidades a medida
          </h2>
          <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
            Cada tipo de pieza tiene su propia guía: medidas, materiales,
            acabados y tiempos de entrega en Lima.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Link
              href="/espejos-a-medida-lima"
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-slow"
            >
              <i className="fas fa-square text-2xl text-amber-500 mb-4"></i>
              <h3 className="title-font text-xl font-bold mb-2">
                Espejos a medida
              </h3>
              <p className="text-gray-600 text-sm">
                Sin marco, con marco de metal, con LED y de cuerpo entero.
              </p>
            </Link>
            <Link
              href="/mamparas-de-bano-lima"
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-slow"
            >
              <i className="fas fa-shower text-2xl text-amber-500 mb-4"></i>
              <h3 className="title-font text-xl font-bold mb-2">
                Mamparas de baño
              </h3>
              <p className="text-gray-600 text-sm">
                Vidrio templado de 8 mm y 10 mm, corredizas, plegables y fijas.
              </p>
            </Link>
            <Link
              href="/estructuras-metalicas-lima"
              className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-slow"
            >
              <i className="fas fa-layer-group text-2xl text-amber-500 mb-4"></i>
              <h3 className="title-font text-xl font-bold mb-2">
                Estructuras metálicas
              </h3>
              <p className="text-gray-600 text-sm">
                Repisas, paneles de acero y herrería decorativa a medida.
              </p>
            </Link>
          </div>
        </div>
      </section>
        {activeSection === "inspiracion" && (
          <section id="inspiracion" className="py-16 bg-white">
            <div className="container mx-auto px-4">
              <h2 className="title-font text-3xl font-bold text-center mb-8">
                Síguenos en Instagram
              </h2>
              <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
                Piezas instaladas, detalles de taller y proyectos recientes.
                Todo lo que hacemos, al día.
              </p>
              <p className="text-center mb-10">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  data-track="instagram-home"
                  className="inline-block bg-[#1A1A1A] hover:bg-[#B08D57] text-white px-8 py-3 rounded-full font-medium transition-slow"
                >
                  Ver @espaciovivo.vip en Instagram
                </a>
              </p>
              <div className="instagram-feed">
                <div className="relative aspect-[1/1] overflow-hidden rounded-lg">
                  <Image
                    src="/images/inspiracion/1.webp"
                    alt="Instagram post 1"
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-slow hover:scale-105"
                    sizes="(max-width: 768px) 45vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[1/1] overflow-hidden rounded-lg">
                  <Image
                    src="/images/inspiracion/2.webp"
                    alt="Instagram post 2"
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-slow hover:scale-105"
                    sizes="(max-width: 768px) 45vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[1/1] overflow-hidden rounded-lg">
                  <Image
                    src="/images/inspiracion/3.webp"
                    alt="Instagram post 3"
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-slow hover:scale-105"
                    sizes="(max-width: 768px) 45vw, 25vw"
                  />
                </div>
                <div className="relative aspect-[1/1] overflow-hidden rounded-lg">
                  <Image
                    src="/images/inspiracion/4.webp"
                    alt="Instagram post 4"
                    fill
                    style={{ objectFit: "cover" }}
                    className="transition-slow hover:scale-105"
                    sizes="(max-width: 768px) 45vw, 25vw"
                  />
                </div>{" "}
              </div>
              <div className="text-center mt-8">
                <a
                  href={SITE.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-amber-500 hover:text-amber-600 font-medium"
                >
                  <i className="fab fa-instagram mr-2 text-xl"></i> @espaciovivo.vip
                </a>
              </div>
            </div>
          </section>
        )}
        <section className="py-16 bg-[#1A1A1A] text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="title-font text-3xl font-bold mb-4">
              ¿Necesitas un diseño personalizado?
            </h2>
            <p className="max-w-2xl mx-auto mb-8">
              Nuestro equipo de diseñadores y artesanos puede crear la pieza
              perfecta para tu espacio.
            </p>
            <Link
              href="#contacto"
              className="bg-[#B08D57] hover:bg-[#96763f] text-gray-900 font-medium py-3 px-8 rounded-full transition-slow inline-block"
            >
              Solicita tu presupuesto
            </Link>
          </div>
        </section>
      </div>

      <section className="py-16 bg-[#EFEBE3] text-[#1A1A1A]">
        <div className="container mx-auto px-4 text-center">
          <h2 className="title-font text-3xl font-bold mb-4">
            ¿Tienes una idea en mente?
          </h2>
          <p className="max-w-2xl mx-auto mb-8">
            Mándanos una foto del espacio y las medidas. Te respondemos con
            precio, acabado y fecha de instalación. Sin compromiso.
          </p>
          <a
            href={whatsappUrl(
              "Hola, quiero cotizar un proyecto a medida. Les envío una foto del espacio.",
            )}
            target="_blank"
            rel="noopener noreferrer"
            data-track="contacto-home"
            className="bg-[#1A1A1A] hover:bg-[#B08D57] text-white px-8 py-3 rounded-full font-medium transition-slow inline-block"
          >
            Enviar una foto por WhatsApp
          </a>
        </div>
      </section>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "HomeGoodsStore",
            "@id": `${SITE.url}/#business`,
            name: SITE.name,
            description:
              "Espejos, mamparas de vidrio templado y estructuras metálicas a medida en Lima, con envíos a todo el Perú.",
            url: SITE.url,
            telephone: SITE.phoneDisplay,
            email: SITE.email,
            image: `${SITE.url}/favicon.svg`,
            address: {
              "@type": "PostalAddress",
              addressLocality: SITE.city,
              addressRegion: SITE.region,
              addressCountry: SITE.country,
            },
            areaServed: [
              { "@type": "City", name: "Lima" },
              { "@type": "Country", name: "Perú" },
            ],
            openingHoursSpecification: [
              {
                "@type": "OpeningHoursSpecification",
                dayOfWeek: [
                  "Monday",
                  "Tuesday",
                  "Wednesday",
                  "Thursday",
                  "Friday",
                ],
                opens: "09:00",
                closes: "19:00",
              },
            ],
          }),
        }}
      />
    </>
  );
}

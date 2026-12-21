import type { Metadata } from "next";
import Link from "next/link";
import { SITE, whatsappUrl } from "@/lib/site";

export const metadata: Metadata = {
  title: "Para arquitectos e interioristas | Espacio Vivo",
  description:
    "Condiciones para estudios de arquitectura, interiorismo y constructoras en Lima: cotización por proyecto, fichas técnicas por pieza y coordinación de instalación.",
  alternates: { canonical: "/para-profesionales" },
};

const ventajas = [
  {
    title: "Una sola interlocución por proyecto",
    text: "Recibimos el plano o el link del proyecto y devolvemos las piezas cotizadas juntas, con medidas y acabados por ambiente.",
  },
  {
    title: "Fichas con medidas reales",
    text: "Cada pieza vuelve con su medida de fabricación, espesor de vidrio y tipo de perfil, para que entre al expediente sin retrabajo.",
  },
  {
    title: "Instalación coordinada",
    text: "Se agenda con la obra y con los otros gremios. Plazo de fabricación de 3 a 7 días hábiles.",
  },
  {
    title: "Garantía de 1 año",
    text: "Cubre fabricación e instalación. Un solo responsable si algo falla, en lugar de culpas repartidas entre proveedores.",
  },
];

export default function ParaProfesionales() {
  const message =
    "Hola, soy arquitecto/a o interiorista. Quiero cotizar un proyecto con varias piezas.";

  return (
    <main className="container mx-auto max-w-3xl px-4 py-14">
      <p className="text-sm uppercase tracking-[0.18em] text-[#B08D57] mb-3">
        Para profesionales
      </p>
      <h1 className="title-font text-3xl md:text-4xl font-bold mb-4">
        Espejos, mamparas y estructuras para tus proyectos
      </h1>
      <p className="text-lg text-gray-700 mb-10 max-w-2xl">
        Trabajamos con estudios de arquitectura, interiorismo y constructoras en
        Lima que necesitan piezas a medida con medidas exactas, plazos claros y
        un responsable único.
      </p>

      <div className="grid sm:grid-cols-2 gap-4 mb-10">
        {ventajas.map((item) => (
          <div
            key={item.title}
            className="rounded-xl bg-white border border-gray-200 p-5"
          >
            <h2 className="font-semibold mb-2 text-[#1A1A1A]">{item.title}</h2>
            <p className="text-sm text-gray-600 leading-relaxed">{item.text}</p>
          </div>
        ))}
      </div>

      <section className="mb-10">
        <h2 className="title-font text-xl font-semibold mb-3">
          Qué necesitamos para cotizar
        </h2>
        <ul className="list-disc pl-5 space-y-2 text-gray-700">
          <li>Plano, croquis o foto con medidas por ambiente.</li>
          <li>Espesor de vidrio y acabado de perfil, si ya está definido.</li>
          <li>Fecha en la que la pieza tiene que estar instalada.</li>
          <li>Distrito y piso, para calcular acceso e instalación.</li>
        </ul>
      </section>

      <div className="rounded-xl bg-white border border-gray-200 p-6">
        <h2 className="title-font text-xl font-semibold mb-2">
          Enviar un proyecto
        </h2>
        <p className="text-gray-700 mb-4">
          Escríbenos por WhatsApp con el proyecto y te respondemos con la
          cotización por pieza. Sin costo y sin compromiso.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={whatsappUrl(message)}
            target="_blank"
            rel="noopener noreferrer"
            data-track="profesionales-whatsapp"
            className="bg-[#B08D57] hover:bg-[#96763f] text-gray-900 font-semibold py-3 px-6 rounded-full transition"
          >
            Enviar proyecto por WhatsApp
          </a>
          <Link
            href="/cotizar"
            className="border border-[#1A1A1A] text-[#1A1A1A] font-semibold py-3 px-6 rounded-full hover:bg-[#F6F3EE] transition"
          >
            Cotizador rápido
          </Link>
        </div>
        <p className="mt-4 text-xs text-gray-500">
          Atención en Lima Metropolitana y envíos a todo el Perú. Horario:
          {" "}
          {SITE.hours}.
        </p>
      </div>
    </main>
  );
}

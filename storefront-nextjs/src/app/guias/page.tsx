import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/lib/site";

export const metadata: Metadata = {
  title: "Guías de espejos, mamparas y vidrio | Espacio Vivo",
  description:
    "Guías prácticas para decidir con medidas y datos: cuánto cuesta una mampara en Lima, cómo medir un espejo, qué vidrio elegir y cómo iluminar un baño.",
  alternates: { canonical: "/guias" },
};

const guides = [
  {
    href: "/guias/cuanto-cuesta-mampara-vidrio-templado-lima",
    title: "¿Cuánto cuesta una mampara de vidrio templado en Lima?",
    summary:
      "Desde S/ 400. Qué incluye el precio, qué lo sube y cómo evitar que la cotización cambie a mitad de camino.",
  },
  {
    href: "/guias/como-medir-espejo-a-medida",
    title: "Cómo medir para un espejo a medida",
    summary:
      "Medir en tres puntos, restar el marco, dejar margen para el LED y enviar todo en centímetros.",
  },
  {
    href: "/guias/espejo-para-bano-pequeno",
    title: "Espejo para baño pequeño: 7 ideas con medidas",
    summary:
      "Vertical de 40 × 80, redondo de 60 cm, con repisa o de cuerpo entero en la puerta.",
  },
  {
    href: "/guias/mampara-corrediza-plegable-fija",
    title: "Mampara corrediza, plegable o fija",
    summary:
      "Cuál conviene según el espacio libre, el uso del baño y el mantenimiento que estás dispuesto a hacer.",
  },
  {
    href: "/guias/vidrio-templado-8mm-vs-10mm",
    title: "Vidrio templado de 8 mm vs 10 mm",
    summary:
      "Rigidez, peso y herrajes: cuándo el 8 mm alcanza y cuándo el 10 mm es la decisión correcta.",
  },
  {
    href: "/guias/espejo-con-luz-led",
    title: "Espejo con luz LED: qué mirar",
    summary:
      "Temperatura de color, CRI, IP44 y transformador accesible. Los números que separan un espejo útil de uno decorativo.",
  },
  {
    href: "/guias/espejo-con-marco-de-metal",
    title: "Espejo con marco de metal: cómo elegirlo",
    summary:
      "Perfil, acabado, fijación y proporción con el mueble que tiene debajo.",
  },
];

export default function GuiasIndex() {
  return (
    <main className="container mx-auto max-w-3xl px-4 py-14">
      <h1 className="title-font text-3xl md:text-4xl font-bold mb-3">
        Guías para decidir con medidas
      </h1>
      <p className="text-gray-700 mb-10 max-w-2xl">
        Lo que conviene saber antes de cotizar un espejo, una mampara o una
        estructura a medida. Sin catálogos infinitos: medidas, materiales y
        precios referenciales de {SITE.city}.
      </p>

      <ul className="space-y-5">
        {guides.map((guide) => (
          <li key={guide.href}>
            <Link
              href={guide.href}
              className="block rounded-xl bg-white border border-gray-200 p-5 hover:border-[#B08D57] transition"
            >
              <h2 className="font-semibold text-lg mb-1 text-[#1A1A1A]">
                {guide.title}
              </h2>
              <p className="text-gray-600 text-sm">{guide.summary}</p>
            </Link>
          </li>
        ))}
      </ul>

      <p className="mt-10">
        <Link href="/cotizar" className="underline font-medium">
          Cotizar con tus medidas
        </Link>
      </p>
    </main>
  );
}

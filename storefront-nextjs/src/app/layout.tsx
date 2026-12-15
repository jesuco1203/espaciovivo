import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { Suspense } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import WhatsAppButton from "@/components/WhatsAppButton";
import CartModal from "@/components/CartModal";
import ScrollReveal from "@/components/ScrollReveal";
import Analytics from "@/components/Analytics";
import { Providers } from "@/context/Providers";
import { SITE } from "@/lib/site";

const poppins = Poppins({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-poppins",
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  verification: {
    google: "CS_SRHdXPFZDTh2xca5GYRGHN9bZtg0fhHnOBLzutEc",
  },
  title:
    "Espacio Vivo | Espejos y Mamparas a Medida en Lima",
  description:
    "Espejos, mamparas de vidrio templado y estructuras metálicas a medida en Lima. Cotiza por WhatsApp, entrega en 3 a 7 días y envíos a todo el Perú.",
  alternates: { canonical: "/" },
  icons: {
    icon: "/favicon.svg",
  },
  openGraph: {
    title:
      "Espacio Vivo | Espejos y Mamparas a Medida en Lima",
    description:
      "Espejos, mamparas de vidrio templado y estructuras metálicas fabricadas a medida en Lima. Envíos a todo el Perú.",
    type: "website",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE.url}/#organization`,
  name: SITE.name,
  url: SITE.url,
  logo: `${SITE.url}/favicon.svg`,
  email: SITE.email,
  telephone: SITE.phoneE164,
  sameAs: [SITE.instagram, SITE.facebook],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es">
      <head>
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/swiper/swiper-bundle.min.css"
        />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        {/* Marca el documento como "con JavaScript" antes de pintar.
            Sin esta clase, el CSS no oculta nada: si JS falla, el
            contenido se ve completo en lugar de quedar en blanco. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `document.documentElement.classList.add('js');`,
          }}
        />
      </head>
      <body
        className={`${poppins.variable} font-sans pt-16 bg-[#F6F3EE] min-h-screen`}
      >
        <Providers>
          <Analytics />
          <Suspense fallback={null}>
            <Header />
          </Suspense>
          <main id="main-content">{children}</main>
          <Footer />
          <CartModal />
          <WhatsAppButton />
          <ScrollReveal />
        </Providers>
      </body>
    </html>
  );
}

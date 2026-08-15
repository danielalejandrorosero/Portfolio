import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import { SITE_URL } from "@/lib/site";
import "./globals.css";

const plexSans = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Daniel Rosero — Desarrollador Full-Stack (Vue, FastAPI, Go)",
  description:
    "Desarrollador full-stack en Cali, Colombia — Vue, FastAPI, Python, Go y Java; sistemas en tiempo real, pipelines de datos automatizados y arquitectura backend.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Daniel Rosero — Desarrollador Full-Stack",
    description:
      "Desarrollador full-stack especializado en Vue, FastAPI, Python y Go — construyendo sistemas en tiempo real y pipelines de datos automatizados para plataformas operativas en producción.",
    type: "website",
    url: SITE_URL,
    siteName: "Daniel Rosero",
    locale: "es_CO",
  },
  twitter: {
    card: "summary_large_image",
    title: "Daniel Rosero — Desarrollador Full-Stack",
    description:
      "Desarrollador full-stack especializado en Vue, FastAPI, Python y Go — construyendo sistemas en tiempo real y pipelines de datos automatizados para plataformas operativas en producción.",
  },
  verification: {
    google: "2UIxybYpk5hcDtCABKCTtMOXYlvTrGU0I3eTIwu260s",
  },
};

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Daniel Alejandro Rosero Ortiz",
  url: SITE_URL,
  jobTitle: "Desarrollador Full-Stack",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Cali",
    addressRegion: "Valle del Cauca",
    addressCountry: "CO",
  },
  sameAs: [
    "https://github.com/danielalejandrorosero",
    "https://www.linkedin.com/in/daniel-alejandro-rosero-ortiz-8894163a9/",
  ],
  knowsAbout: [
    "Vue.js",
    "FastAPI",
    "Python",
    "Go",
    "Java",
    "TypeScript",
    "Docker",
    "Linux",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        {children}
      </body>
    </html>
  );
}

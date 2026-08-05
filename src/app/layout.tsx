import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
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
  title: "Daniel Rosero — Desarrollador Full-Stack (Vue, FastAPI, Go)",
  description:
    "Desarrollador full-stack en Cali, Colombia — Vue, FastAPI, Python, Go y Java; sistemas en tiempo real, pipelines de datos automatizados y arquitectura backend.",
  openGraph: {
    title: "Daniel Rosero — Desarrollador Full-Stack",
    description:
      "Desarrollador full-stack especializado en Vue, FastAPI, Python y Go — construyendo sistemas en tiempo real y pipelines de datos automatizados para plataformas operativas en producción.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      className={`${plexSans.variable} ${plexMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}

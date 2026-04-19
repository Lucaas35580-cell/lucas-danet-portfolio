import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Lucas Danet — Actuaire Complémentaire Santé",
  description:
    "Actuaire spécialisé en complémentaire santé, mutuelles et institutions de prévoyance. Analyses de sinistralité, provisions IBNR, projections P/C pluriannuelles et tarification.",
  keywords: [
    "actuaire",
    "complémentaire santé",
    "mutuelle",
    "sinistralité",
    "IBNR",
    "provisions",
    "tarification",
    "S/P",
    "triangles de développement",
  ],
  openGraph: {
    title: "Lucas Danet — Actuaire Complémentaire Santé",
    description:
      "Analyses actuarielles en complémentaire santé : sinistralité, provisions, projections et tarification.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body className="bg-dark text-slate-200 min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

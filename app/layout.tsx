import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Sortie en entreprise - Nexus Club x CMC Algérie",
  description:
    "Inscription à la sortie en entreprise organisée par Nexus Club chez CMC Algérie - 10 février 2026",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body>{children}</body>
    </html>
  );
}

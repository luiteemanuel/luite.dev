import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Luite Emanuel — Engenheiro de Dados Sênior & Tech Lead",
  description:
    "Portfólio de Luite Emanuel: Engenheiro de Dados Sênior, Arquiteto de Dados e Tech Lead. Pipelines serverless na AWS e GCP, plataformas event-driven e IA Generativa.",
  keywords: [
    "Luite Emanuel",
    "Engenheiro de Dados",
    "Senior Data Engineer",
    "Data Architect",
    "Tech Lead",
    "AWS",
    "GCP",
    "BigQuery",
    "Python",
    "Go",
    "Terraform",
    "Airflow",
  ],
  authors: [{ name: "Luite Emanuel", url: "https://github.com/luiteemanuel" }],
  openGraph: {
    title: "Luite Emanuel — Engenheiro de Dados Sênior & Tech Lead",
    description:
      "Construindo plataformas de dados escaláveis, arquiteturas serverless e soluções com IA Generativa.",
    type: "website",
    locale: "pt_BR",
  },
};

const themeScript = `
(function() {
  try {
    var stored = localStorage.getItem("theme");
    var prefersDark = window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches;
    if (stored === "dark" || (!stored && prefersDark)) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="pt-BR"
      className={`${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body className="font-mono tracking-wide antialiased bg-white text-ink dark:bg-[#12161d] dark:text-palladian transition-colors duration-200">
        {children}
      </body>
    </html>
  );
}

import type { Metadata } from "next";
import { Playfair_Display, Montserrat } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Mark Marcenaria | Móveis Sob Medida de Alto Padrão",
  description: "Projetos de marcenaria sob medida e móveis planejados exclusivos. Acabamento refinado e design sofisticado para o seu lar.",
  openGraph: {
    title: "Mark Marcenaria | Móveis Sob Medida de Alto Padrão",
    description: "Projetos de marcenaria sob medida e móveis planejados exclusivos. Acabamento refinado e design sofisticado para o seu lar.",
    images: ["/imagens/logo.png"],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="pt-BR"
      className={`${playfair.variable} ${montserrat.variable} h-full antialiased scroll-smooth`}
    >
      <body className="min-h-full flex flex-col bg-[#F2F0EF] text-[#121212]">
        {children}
      </body>
    </html>
  );
}

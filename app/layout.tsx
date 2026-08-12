import type { Metadata } from "next";
import { Montserrat, Playfair_Display } from "next/font/google";
import { headers } from "next/headers";
import "./globals.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const requestHeaders = await headers();
  const host = requestHeaders.get("x-forwarded-host") ?? requestHeaders.get("host") ?? "patosdemilhas.com.br";
  const protocol = requestHeaders.get("x-forwarded-proto") ?? (host.includes("localhost") ? "http" : "https");
  const origin = `${protocol}://${host}`;

  return {
    metadataBase: new URL(origin),
    title: "Patos de Milhas | Mais milhas. Mais liberdade.",
    description: "Aprenda a acumular e usar milhas com inteligência para viajar mais, melhor e por muito menos.",
    icons: {
      icon: "/images/mascote-patos-de-milhas.png",
      shortcut: "/images/mascote-patos-de-milhas.png",
    },
    openGraph: {
      title: "Patos de Milhas | Mais milhas. Mais liberdade.",
      description: "Estratégias inteligentes para transformar gastos do dia a dia em viagens inesquecíveis.",
      type: "website",
      locale: "pt_BR",
      url: origin,
      images: [{ url: `${origin}/og.png`, width: 1536, height: 904, alt: "Milhas — Mais milhas. Mais liberdade." }],
    },
    twitter: {
      card: "summary_large_image",
      title: "Patos de Milhas | Mais milhas. Mais liberdade.",
      description: "Estratégias inteligentes para transformar gastos do dia a dia em viagens inesquecíveis.",
      images: [`${origin}/og.png`],
    },
  };
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR">
      <body className={`${montserrat.variable} ${playfair.variable}`}>{children}</body>
    </html>
  );
}

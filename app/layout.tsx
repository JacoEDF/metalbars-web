import type { Metadata } from "next";
import { Inter, Oswald } from "next/font/google";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://metalbarsgt.com"),
  title: "Metal Bars Training Equipment | Equipo de Gimnasio en Guatemala",
  description:
    "Racks, jaulas, bancas, máquinas y equipo de gimnasio para casa y gimnasios comerciales. Fabricación propia y línea importada. Envío e instalación gratis en la capital.",
  openGraph: {
    title: "Metal Bars Training Equipment",
    description:
      "Equipo de gimnasio para casa y comercial en Guatemala. Racks, jaulas, bancas, máquinas, cardio y más.",
    images: ["/og-image.jpg"],
    locale: "es_GT",
  },
  other: {
    "facebook-domain-verification": "xv86eat4lo5jnw9ua1uro7wkfw0k6k",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${inter.variable} ${oswald.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        {children}
      </body>
    </html>
  );
}

"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const navLinks = [
  { href: "#categorias", label: "Categorías" },
  { href: "#destacados", label: "Destacados" },
  { href: "#nosotros", label: "Por qué Metal Bars" },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 lg:px-8">
        <a href="#top" className="flex items-center gap-2">
          <Image
            src="/logo-metalbars.jpeg"
            alt="Metal Bars Training Equipment"
            width={44}
            height={44}
            className="rounded"
          />
          <span className="font-display text-lg font-semibold uppercase tracking-wide text-foreground">
            Metal Bars
          </span>
        </a>

        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-foreground-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={buildWhatsAppLink("Hola, quiero cotizar equipo de gimnasio")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 bg-red px-4 py-2 text-sm font-semibold uppercase tracking-wide text-white transition-colors hover:bg-red-dark"
        >
          <MessageCircle className="h-4 w-4" />
          Cotizar
        </a>
      </div>
    </header>
  );
}

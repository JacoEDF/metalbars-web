"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { MessageCircle, ShieldCheck, Truck, Percent } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

const badges = [
  { icon: ShieldCheck, label: "6 meses de garantía" },
  { icon: Truck, label: "Envío e instalación gratis en la capital" },
  { icon: Percent, label: "Descuento por volumen" },
];

export default function Hero() {
  return (
    <section id="top" className="relative flex min-h-screen items-center overflow-hidden pt-24">
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1534368420009-621bfab424a8?q=80&w=1920&auto=format&fit=crop"
          alt="Equipo de gimnasio Metal Bars"
          fill
          preload
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/85 to-background/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl"
        >
          <span className="inline-block bg-red px-3 py-1 text-xs font-semibold uppercase tracking-widest text-white">
            Fabricación propia + línea importada
          </span>
          <h1 className="font-display mt-6 text-5xl font-bold uppercase leading-[0.95] tracking-tight text-foreground sm:text-6xl lg:text-7xl">
            Equipa tu gimnasio
            <span className="block text-red">sin límites</span>
          </h1>
          <p className="mt-6 max-w-xl text-lg text-foreground-muted">
            Racks, jaulas, bancas y máquinas fabricadas para durar. Desde tu
            gimnasio en casa hasta equipo profesional importado para
            gimnasios comerciales — todo con garantía real.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href={buildWhatsAppLink(
                "Hola, quiero saber más sobre el equipo de Metal Bars"
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-pulse inline-flex items-center gap-2 bg-red px-6 py-4 text-sm font-semibold uppercase tracking-wide text-white transition-transform hover:scale-[1.03]"
            >
              <MessageCircle className="h-5 w-5" />
              Cotizar por WhatsApp
            </a>
            <a
              href="#categorias"
              className="inline-flex items-center gap-2 border border-border px-6 py-4 text-sm font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-red hover:text-red"
            >
              Ver catálogo
            </a>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {badges.map((badge) => (
              <div key={badge.label} className="flex items-center gap-3">
                <badge.icon className="h-6 w-6 shrink-0 text-red" />
                <span className="text-sm text-foreground-muted">
                  {badge.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

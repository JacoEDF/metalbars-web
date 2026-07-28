import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background-alt py-12">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-6 px-6 text-center lg:px-8">
        <Image
          src="/logo-metalbars.jpeg"
          alt="Metal Bars Training Equipment"
          width={64}
          height={64}
          className="rounded"
        />
        <p className="max-w-md text-sm text-foreground-muted">
          Equipo de gimnasio fabricado en Guatemala y línea importada para
          uso en casa y gimnasios comerciales.
        </p>
        <a
          href={buildWhatsAppLink("Hola, quiero más información")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-red hover:text-foreground"
        >
          <MessageCircle className="h-4 w-4" />
          Escríbenos por WhatsApp
        </a>
        <p className="text-xs text-foreground-muted">
          © {new Date().getFullYear()} Metal Bars Training Equipment. Ciudad
          de Guatemala.
        </p>
      </div>
    </footer>
  );
}

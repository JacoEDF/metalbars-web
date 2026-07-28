import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function CtaFinal() {
  return (
    <section className="bg-red py-20">
      <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
        <h2 className="font-display text-4xl font-bold uppercase leading-tight text-white sm:text-5xl">
          ¿Listo para equipar tu gimnasio?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-white/90">
          Cuéntanos qué necesitas y te asesoramos sin compromiso. Precios,
          fotos y disponibilidad al instante por WhatsApp.
        </p>
        <a
          href={buildWhatsAppLink(
            "Hola, quiero equipar mi gimnasio con Metal Bars"
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-flex items-center gap-2 bg-white px-8 py-4 text-sm font-semibold uppercase tracking-wide text-red transition-transform hover:scale-[1.03]"
        >
          <MessageCircle className="h-5 w-5" />
          Escribir por WhatsApp
        </a>
      </div>
    </section>
  );
}

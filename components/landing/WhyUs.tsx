import Image from "next/image";
import { ShieldCheck, Truck, Percent, Factory } from "lucide-react";

const reasons = [
  {
    icon: Factory,
    title: "Fabricación propia",
    description:
      "Racks, jaulas y bancas construidas en Guatemala pensadas para el espacio y presupuesto de tu hogar o gimnasio.",
  },
  {
    icon: ShieldCheck,
    title: "Garantía real",
    description:
      "6 meses de garantía contra defectos de fabricación en todo el equipo.",
  },
  {
    icon: Truck,
    title: "Envío e instalación",
    description:
      "Gratis en la capital. Para otros departamentos, cotizamos según dirección y acceso.",
  },
  {
    icon: Percent,
    title: "Descuento por volumen",
    description:
      "Comprando varios equipos o máquinas se aplica un descuento especial. Consulta con tu asesor.",
  },
];

export default function WhyUs() {
  return (
    <section id="nosotros" className="relative overflow-hidden bg-background py-24">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-16 px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative aspect-[4/5] overflow-hidden lg:order-2">
          <Image
            src="https://images.unsplash.com/photo-1571731956672-f2b94d7dd0cb?q=80&w=1200&auto=format&fit=crop"
            alt="Instalación de equipo Metal Bars"
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent" />
        </div>

        <div className="lg:order-1">
          <span className="text-sm font-semibold uppercase tracking-widest text-red">
            Por qué Metal Bars
          </span>
          <h2 className="font-display mt-3 text-4xl font-bold uppercase text-foreground sm:text-5xl">
            Calidad que aguanta el peso
          </h2>

          <div className="mt-10 space-y-8">
            {reasons.map((reason) => (
              <div key={reason.title} className="flex gap-4">
                <reason.icon className="h-8 w-8 shrink-0 text-red" />
                <div>
                  <h3 className="font-display text-lg font-semibold uppercase text-foreground">
                    {reason.title}
                  </h3>
                  <p className="mt-1 text-sm text-foreground-muted">
                    {reason.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

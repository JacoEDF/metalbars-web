import { ArrowUpRight } from "lucide-react";
import { categories } from "@/data/catalog";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function Categories() {
  return (
    <section id="categorias" className="bg-background-alt py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <span className="text-sm font-semibold uppercase tracking-widest text-red">
            Catálogo completo
          </span>
          <h2 className="font-display mt-3 text-4xl font-bold uppercase text-foreground sm:text-5xl">
            Todo lo que necesita tu gimnasio
          </h2>
          <p className="mt-4 text-foreground-muted">
            Escríbenos por WhatsApp mencionando la categoría y te enviamos
            fotos, especificaciones y precios actualizados al instante.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">
          {categories.map((category) => (
            <a
              key={category.slug}
              href={buildWhatsAppLink(
                `Hola, quiero información sobre ${category.name}`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex min-h-[180px] flex-col justify-between bg-background p-6 transition-colors hover:bg-surface"
            >
              <div>
                <h3 className="font-display text-lg font-semibold uppercase text-foreground group-hover:text-red">
                  {category.name}
                </h3>
                <p className="mt-2 text-sm text-foreground-muted">
                  {category.description}
                </p>
              </div>
              <ArrowUpRight className="mt-4 h-5 w-5 text-foreground-muted transition-colors group-hover:text-red" />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}

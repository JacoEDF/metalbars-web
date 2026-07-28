import Image from "next/image";
import { MessageCircle } from "lucide-react";
import { featuredProducts } from "@/data/catalog";
import { buildWhatsAppLink } from "@/lib/whatsapp";

export default function FeaturedProducts() {
  return (
    <section id="destacados" className="bg-background py-24">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="text-sm font-semibold uppercase tracking-widest text-red">
              Productos destacados
            </span>
            <h2 className="font-display mt-3 text-4xl font-bold uppercase text-foreground sm:text-5xl">
              Lo más pedido
            </h2>
          </div>
          <a
            href={buildWhatsAppLink(
              "Hola, quiero ver el catálogo completo de Metal Bars"
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-semibold uppercase tracking-wide text-red hover:text-foreground"
          >
            Ver catálogo completo →
          </a>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featuredProducts.map((product) => (
            <div
              key={product.name}
              className="group flex flex-col border border-border bg-background-alt"
            >
              <div className="relative aspect-square overflow-hidden">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                <span className="absolute left-3 top-3 bg-red px-2 py-1 text-xs font-semibold uppercase text-white">
                  {product.category}
                </span>
              </div>
              <div className="flex flex-1 flex-col p-5">
                <h3 className="font-display text-base font-semibold uppercase leading-tight text-foreground">
                  {product.name}
                </h3>
                <p className="mt-1 text-xs text-foreground-muted">
                  {product.spec}
                </p>
                <div className="mt-4 flex items-center justify-between">
                  <span className="font-display text-xl font-bold text-red">
                    {product.price}
                  </span>
                </div>
                <a
                  href={buildWhatsAppLink(
                    `Hola, quiero cotizar: ${product.name}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center justify-center gap-2 border border-border py-2.5 text-xs font-semibold uppercase tracking-wide text-foreground transition-colors hover:border-red hover:bg-red hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" />
                  Cotizar
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

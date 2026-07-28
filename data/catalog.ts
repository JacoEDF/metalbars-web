export type Category = {
  slug: string;
  name: string;
  description: string;
  line: "casa" | "profesional" | "ambas";
};

export const categories: Category[] = [
  {
    slug: "racks-jaulas",
    name: "Racks y Jaulas",
    description: "Squat racks, jaulas de potencia y parques de calistenia.",
    line: "ambas",
  },
  {
    slug: "bancas-maquinas",
    name: "Bancas y Máquinas",
    description: "Bancas romanas, predicadores, ajustables e inclinadas.",
    line: "ambas",
  },
  {
    slug: "barras-discos",
    name: "Barras, Discos y Mancuernas",
    description: "Barras olímpicas, discos de hierro fundido y mancuernas.",
    line: "ambas",
  },
  {
    slug: "musculacion-profesional",
    name: "Musculación Profesional",
    description: "Máquinas selectorizadas importadas para gimnasios comerciales.",
    line: "profesional",
  },
  {
    slug: "cardio",
    name: "Cardio",
    description: "Caminadoras, bicicletas, remo, escaladoras y elípticas.",
    line: "ambas",
  },
  {
    slug: "bumper-plates",
    name: "Bumper Plates",
    description: "Discos de caucho para crossfit y levantamiento olímpico.",
    line: "profesional",
  },
  {
    slug: "funcional-crossfit",
    name: "Funcional y Crossfit",
    description: "Wall balls, sandbags, power bags, chalecos con peso y cajones.",
    line: "profesional",
  },
  {
    slug: "boxeo-mma",
    name: "Boxeo y MMA",
    description: "Sacos, guantes y equipo de entrenamiento de combate.",
    line: "profesional",
  },
  {
    slug: "yoga-rehabilitacion",
    name: "Yoga y Rehabilitación",
    description: "Colchonetas, bandas y accesorios de movilidad y recuperación.",
    line: "profesional",
  },
  {
    slug: "accesorios-almacenamiento",
    name: "Accesorios y Almacenamiento",
    description: "Racks para discos y mancuernas, pisos de caucho y más.",
    line: "ambas",
  },
];

export type Product = {
  name: string;
  category: string;
  price: string;
  spec: string;
  image: string;
};

export const featuredProducts: Product[] = [
  {
    name: "Power Rack Para Gimnasio",
    category: "Racks y Jaulas",
    price: "Q 5,999",
    spec: "No incluye barra y discos",
    image:
      "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Rack de Sentadillas con Barra Para Dominadas",
    category: "Racks y Jaulas",
    price: "Q 2,699",
    spec: "Ideal para gimnasio en casa",
    image:
      "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Banca Ajustable Industrial",
    category: "Bancas y Máquinas",
    price: "Q 4,500",
    spec: "Hierro 2.5mm · Carga 660 lb",
    image:
      "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Barra Olímpica Negra 20kg",
    category: "Barras",
    price: "Q 1,200",
    spec: "750 lb de capacidad · 2 cojinetes",
    image:
      "https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Bumper Plate Negro 45 lb",
    category: "Bumper Plates",
    price: "Q 700",
    spec: "Hierro con recubrimiento de caucho",
    image:
      "https://images.unsplash.com/photo-1517344884509-a0c97ec11bcc?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Máquina 4 Estaciones",
    category: "Musculación Profesional",
    price: "Q 39,500",
    spec: "2 torres de 220 lb + 2 de 176 lb",
    image:
      "https://images.unsplash.com/photo-1570829460005-c840387bb1ca?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Caminadora Profesional 8900T",
    category: "Cardio",
    price: "Q 21,500",
    spec: "Motor 4.0 hp · Inclinación 0-15",
    image:
      "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=1200&auto=format&fit=crop",
  },
  {
    name: "Chaleco Con Peso 20 kg",
    category: "Funcional y Crossfit",
    price: "Q 1,400",
    spec: "20 placas de hierro de 1kg",
    image:
      "https://images.unsplash.com/photo-1517963628607-235ccdd5476c?q=80&w=1200&auto=format&fit=crop",
  },
];

export const brands = [
  "Metal Bars",
  "Lycan Fitness",
  "Volxfit",
  "Apollo Athletics",
  "Practical Fitness",
  "Athletic Vision",
];

import type { MetadataRoute } from "next";
import jornadas from "@/data/jornadas.json";
import { Jornada } from "@/lib/types";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = process.env.NEXT_PUBLIC_SITE_URL || "https://example.com";
  const eventos = jornadas as Jornada[];
  const paginas = ["", "/jornadas-gastronomicas/", "/calendario/", "/sobre-nosotros/"];
  return [
    ...paginas.map((path) => ({ url: base + path, lastModified: new Date(), changeFrequency: "weekly" as const, priority: path === "" ? 1 : 0.8 })),
    ...eventos.map((evento) => ({
      url: `${base}/jornadas/${evento.slug}/`,
      lastModified: new Date(evento.ultima_verificacion + "T12:00:00"),
      changeFrequency: "weekly" as const,
      priority: 0.7
    }))
  ];
}
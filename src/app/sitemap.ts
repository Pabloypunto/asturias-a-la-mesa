import type { MetadataRoute } from "next";
import { getJornadas } from "@/lib/sanity";
import site from "@/data/site.json";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url;
  const eventos = await getJornadas();
  const paginas = ["", "/jornadas-gastronomicas/", "/calendario/", "/sobre-nosotros/"];

  return [
    ...paginas.map((path) => ({
      url: base + path,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...eventos.map((evento) => ({
      url: `${base}/jornadas/${evento.slug}/`,
      lastModified: new Date(evento.ultima_verificacion + "T12:00:00"),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}

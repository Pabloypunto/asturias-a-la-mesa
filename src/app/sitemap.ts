import type { MetadataRoute } from "next";
import { getJornadas, getEstablecimientos } from "@/lib/sanity";
import site from "@/data/site.json";

export const revalidate = 300;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url;
  const [eventos, establecimientos] = await Promise.all([getJornadas(), getEstablecimientos()]);
  const paginas = [
    "",
    "/jornadas-gastronomicas/",
    "/ferias-agroalimentarias/",
    "/establecimientos/",
    "/calendario/",
    "/turismo-gastronomico-asturias/",
    "/sobre-nosotros/",
    "/aviso-legal/",
    "/politica-de-privacidad/",
    "/politica-de-cookies/"
  ];

  return [
    ...paginas.map((path) => ({
      url: base + path,
      lastModified: new Date(),
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...establecimientos.map((item) => ({ url: `${base}/establecimientos/${item.slug}/`, lastModified: new Date(), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...eventos.map((evento) => ({
      url: `${base}/jornadas/${evento.slug}/`,
      lastModified: new Date(evento.ultima_verificacion + "T12:00:00"),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}

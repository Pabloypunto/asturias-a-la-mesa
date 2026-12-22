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
    "/jornadas-gastronomicas/oviedo/",
    "/jornadas-gastronomicas/gijon/",
    "/jornadas-gastronomicas/mieres/",
    "/jornadas-gastronomicas/llanes/",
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
      changeFrequency: "weekly" as const,
      priority: path === "" ? 1 : 0.8,
    })),
    ...establecimientos.map((item) => ({ url: `${base}/establecimientos/${item.slug}/`, ...(item.actualizado_en ? { lastModified: new Date(item.actualizado_en) } : {}), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...eventos.map((evento) => ({
      url: `${base}/jornadas/${evento.slug}/`,
      ...(evento.actualizado_en ? { lastModified: new Date(evento.actualizado_en) } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}

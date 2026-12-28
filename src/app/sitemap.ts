import type { MetadataRoute } from "next";
import { getJornadas, getEstablecimientos } from "@/lib/sanity";
import site from "@/data/site.json";

export const revalidate = 300;

const meses = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];

function getCalendarYear() {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Madrid", year: "numeric", month: "2-digit"
  }).formatToParts(new Date());
  const values = Object.fromEntries(parts.map((part) => [part.type, part.value]));
  const year = Number(values.year);
  const month = Number(values.month) - 1;
  return year + (month === 11 ? 1 : 0);
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = site.url;
  const [eventos, establecimientos] = await Promise.all([getJornadas(), getEstablecimientos()]);
  const calendarYear = getCalendarYear();
  const mesesConEventos = meses.flatMap((mes, index) => {
    const start = new Date(calendarYear, index, 1);
    const end = new Date(calendarYear, index + 1, 0, 23, 59, 59);
    const hasEvents = eventos.some((evento) => {
      const from = new Date(evento.fecha_inicio + "T00:00:00");
      const to = new Date(evento.fecha_fin + "T23:59:59");
      return from <= end && to >= start;
    });
    return hasEvents ? [{
      url: `${base}/calendario/${mes}-${calendarYear}/`,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    }] : [];
  });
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
    ...mesesConEventos,
    ...establecimientos.map((item) => ({ url: `${base}/establecimientos/${item.slug}/`, ...(item.actualizado_en ? { lastModified: new Date(item.actualizado_en) } : {}), changeFrequency: "monthly" as const, priority: 0.5 })),
    ...eventos.map((evento) => ({
      url: `${base}/jornadas/${evento.slug}/`,
      ...(evento.actualizado_en ? { lastModified: new Date(evento.actualizado_en) } : {}),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}

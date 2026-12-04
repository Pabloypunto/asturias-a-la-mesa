import type { MetadataRoute } from "next";
export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://asturiasalamesa.es";
  return ["", "/jornadas-gastronomicas/", "/calendario/", "/sobre-nosotros/"].map((path) => ({ url: base + path, lastModified: new Date(), changeFrequency: "weekly", priority: path === "" ? 1 : 0.7 }));
}

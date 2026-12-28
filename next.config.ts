import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Mantener las URLs canónicas con barra final.
  // Next.js gestiona las redirecciones permanentes configuradas.
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/establecimientos/restaurante-la-consistorial", destination: "/establecimientos/la-consistorial", statusCode: 301 },
      { source: "/establecimientos/rte-cafe-consistorial", destination: "/establecimientos/la-consistorial", statusCode: 301 },
      { source: "/establecimientos/vinoteca-planta-14", destination: "/establecimientos/planta-14", statusCode: 301 },
      { source: "/establecimientos/meson-la-llera", destination: "/establecimientos/la-llera", statusCode: 301 },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
    ],
  }
};

export default nextConfig;

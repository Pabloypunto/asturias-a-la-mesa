import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Mantener las URLs canónicas con barra final.
  // Next.js gestiona automáticamente la redirección permanente.
  trailingSlash: true,
  async redirects() {
    return [
      { source: "/establecimientos/restaurante-la-consistorial", destination: "/establecimientos/la-consistorial", permanent: true },
      { source: "/establecimientos/rte-cafe-consistorial", destination: "/establecimientos/la-consistorial", permanent: true },
      { source: "/establecimientos/vinoteca-planta-14", destination: "/establecimientos/planta-14", permanent: true },
      { source: "/establecimientos/meson-la-llera", destination: "/establecimientos/la-llera", permanent: true },
    ];
  },
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
    ],
  }
};

export default nextConfig;

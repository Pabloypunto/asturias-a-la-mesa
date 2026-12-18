import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // Mantener las URLs canónicas con barra final.
  // Next.js gestiona automáticamente la redirección permanente.
  trailingSlash: true
};

export default nextConfig;

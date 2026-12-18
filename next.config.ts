import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  poweredByHeader: false,
  reactStrictMode: true,
  // La web utiliza URLs canónicas con barra final.
  trailingSlash: true,
  // La normalización se hace en middleware para responder con HTTP 301.
  skipTrailingSlashRedirect: true
};

export default nextConfig;

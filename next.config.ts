import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // l'interface d'édition est accessible via /admin
  async redirects() {
    return [{ source: "/admin", destination: "/keystatic", permanent: false }];
  },
};

export default nextConfig;

import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
  /*output:"export",*/
  eslint: {
    ignoreDuringBuilds: true, // Ignora errores y advertencias de ESLint durante la compilación
  },

};

export default nextConfig;

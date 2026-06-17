import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Telefondan LAN IP ile dev server'a girince Next, farkli origin'den gelen
  // /_next/* isteklerini engelliyordu (beyaz ekran). Bu IP'lere izin ver.
  allowedDevOrigins: ["192.168.1.4", "localhost"],
};

export default nextConfig;

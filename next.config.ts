import type { NextConfig } from "next";
import { dirname } from "path";
import { fileURLToPath } from "url";

const here = dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  output: "standalone",
  // A típushibák mostantól a buildet is eldöntik (K2 javítás) – a CI typecheck
  // lépése mellett a helyi build is védi a main ágat.
  // Turbopack root: egy szinttel feljebb régi package-lock élt, ami miatt a
  // workspace root félre volt állítva (jelzés: "multiple lockfiles").
  turbopack: { root: here },
  reactStrictMode: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "Referrer-Policy", value: "no-referrer" },
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
        ],
      },
    ];
  },
};

export default nextConfig;

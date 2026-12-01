import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Keep these paired, as recommended by the installed Next.js version.
  cacheComponents: true,
  partialPrefetching: true,
  typedRoutes: true,
};

export default nextConfig;

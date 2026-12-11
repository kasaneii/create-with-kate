import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  turbopack: { root: process.cwd() },
  outputFileTracingRoot: process.cwd(),
  poweredByHeader: false,
  outputFileTracingExcludes: { "*": ["./docs/**/*", "./tests/**/*", "./test-results/**/*", "./playwright-report/**/*", "./.git/**/*"] },
};

export default nextConfig;

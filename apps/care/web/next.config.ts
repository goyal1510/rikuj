import type { NextConfig } from "next";
import { PHASE_DEVELOPMENT_SERVER } from "next/constants";

export default function config(phase: string): NextConfig {
  return {
    devIndicators: false,
    // Production builds/cache restores must never replace an active dev tree.
    distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next" : ".next-build",
    transpilePackages: ["@rikuj/care-contracts", "@rikuj/values", "@rikuj/ui"],
    poweredByHeader: false,
    // Long local UI sessions visit hundreds of routes on a 16 GB workstation.
    // Eviction needs the persistent dev cache; GC removes unreachable work.
    // Keep these Turbopack development controls out of production builds.
    ...(phase === PHASE_DEVELOPMENT_SERVER
      ? {
          experimental: {
            turbopackFileSystemCacheForDev: true,
            turbopackMemoryEviction: "full" as const,
            turbopackGc: { rootTtlMs: 60_000 },
          },
        }
      : { experimental: { cpus: 1, webpackMemoryOptimizations: true } }),
  };
}

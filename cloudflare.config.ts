import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "5807b60399ca352c55a1780d3b5b8ec9",
  worker: defineWorker({
    name: "uabc-landing",
    domains: ["landing.uabc.app"],
    compatibilityFlags: ["nodejs_compat"],
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-25",
    observability: {
      enabled: true,
      traces: { enabled: true },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
    },
  }),
});

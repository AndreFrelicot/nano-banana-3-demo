import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "nano-banana-3-demo",
    compatibilityDate: "2026-12-12",
    domains: ["nb3.andrefrelicot.dev"],
    workersDev: false,
    previewUrls: false,
    assets: { htmlHandling: "auto-trailing-slash" },
  },
});

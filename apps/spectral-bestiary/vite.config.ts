import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: { outDir: "../../dist/spectral-bestiary", emptyOutDir: true, target: "es2022", assetsInlineLimit: 0 },
});

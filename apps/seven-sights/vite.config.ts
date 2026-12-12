import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: { outDir: "../../dist/seven-sights", emptyOutDir: true, target: "es2022", assetsInlineLimit: 0 },
});

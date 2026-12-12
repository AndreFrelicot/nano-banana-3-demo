import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  build: { outDir: "../../dist/living-painting", emptyOutDir: true, target: "es2022", assetsInlineLimit: 0 },
});

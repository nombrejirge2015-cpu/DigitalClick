import { defineConfig } from "astro/config";
import tailwind from "@astrojs/tailwind";

// https://astro.build/config
export default defineConfig({
  site: "https://digitalclick.bo", // ← Cambia por tu dominio real
  integrations: [tailwind()],
  compressHTML: true,
  build: {
    // Optimizar assets en producción
    inlineStylesheets: "auto",
  },
});

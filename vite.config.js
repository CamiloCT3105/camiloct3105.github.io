import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Dos páginas: el portafolio (index.html) y la hoja de vida (cv.html).
// base relativa: funciona igual en usuario.github.io y en un subdirectorio.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { rollupOptions: { input: ["index.html", "cv.html"] } },
});

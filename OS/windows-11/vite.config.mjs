import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// Vite and the React plugin come from Shellter's own node_modules, two folders up.
export default defineConfig({
  base: "./",
  plugins: [react()],
  publicDir: false,
  build: {
    // The pictures already live there, so the folder must not be emptied.
    outDir: "../../public/sandbox/windows-11",
    emptyOutDir: false,
    rollupOptions: {
      output: {
        entryFileNames: "app.js",
        chunkFileNames: "[name].js",
        assetFileNames: "[name][extname]",
      },
    },
  },
});

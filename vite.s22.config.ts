import { defineConfig } from "vite";

export default defineConfig({
  base: "./",
  publicDir: false,
  build: {
    outDir: "dist/s22-review",
    rollupOptions: { input: "s22-review.html" },
  },
});

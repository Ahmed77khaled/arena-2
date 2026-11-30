import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  css: { postcss: { plugins: [] } },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    allowedHosts: true,
  },
});

import { defineConfig } from "vite";
export default defineConfig({
  base: "./",
  css: { postcss: { plugins: [] } },
  server: {
    host: "0.0.0.0",
    port: 5173,
    strictPort: true,
    allowedHosts: [
      ".v0.build",
      "sb-3hbe35q00q02.vercel.run",
      "sb-7m7cwzq70hec.vercel.run",
    ],
  },
});

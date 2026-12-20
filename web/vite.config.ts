/// <reference types="vitest/config" />
import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// In Docker the Rails API is reachable at http://api:3000.
// Outside Docker, set API_URL=http://localhost:3000.
const apiUrl = process.env.API_URL ?? "http://api:3000";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: true,
    port: 5173,
    // Polling makes file watching reliable inside Docker on macOS.
    watch: { usePolling: true },
    // Requests to /api go to Rails, so the browser never needs CORS.
    proxy: {
      "/api": { target: apiUrl },
    },
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: "./src/test/setup.ts",
    unstubGlobals: true,
    unstubEnvs: true,
  },
});

/// <reference types="vitest/config" />
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { serviceWorkerPlugin } from "./tools/pwa.ts";

export default defineConfig(({ command }) => ({
  base: command === "build" ? "/phase-ii-plan/" : "/",
  server: {
    port: 5283,
    strictPort: true,
  },
  preview: {
    port: 5283,
    strictPort: true,
  },
  plugins: [react(), serviceWorkerPlugin()],
  test: {
    environment: "node",
    include: ["src/**/*.test.ts", "tools/**/*.test.ts"],
  },
}));

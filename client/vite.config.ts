/// <reference types="vitest" />
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import svgr from "vite-plugin-svgr";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/__tests__/setupTests.ts"],
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      "@hooks": path.resolve(__dirname, "./src/hooks"),
      "@types": path.resolve(__dirname, "./src/types"),
      "@services": path.resolve(__dirname, "./src/services"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@assets": path.resolve(__dirname, "./src/assets"),
      "@reducers": path.resolve(__dirname, "./src/store/reducers"),
      "@constants": path.resolve(__dirname, "./src/constants2"),
      "@styles": path.resolve(__dirname, "./src/styles"),
      "@utils": path.resolve(__dirname, "./src/utils"),
    },
  },
  plugins: [
    tailwindcss(),
    react(),
    svgr({
      include: "**/*.svg",
      svgrOptions: {
        // template: svgTemplate,
        // typescript: true, // causing a typescript error for some reason
        ref: true,
        memo: true,
        svgProps: {
          ref: "ref",
        },
        prettierConfig: {
          parser: "typescript",
        },
      },
    }),
  ],
});

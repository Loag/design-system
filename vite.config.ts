import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
export default defineConfig(({ mode }) => ({
  plugins: [react()],
  publicDir: mode === "library" ? false : "public",
  build:
    mode === "library"
      ? {
          outDir: "dist-library",
          lib: {
            entry: "design-system/index.ts",
            formats: ["es"],
            fileName: "index",
          },
          rolldownOptions: {
            external: ["react", "react/jsx-runtime"],
            output: { banner: '"use client";' },
          },
        }
      : undefined,
}));

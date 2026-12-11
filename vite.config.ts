/// <reference types="vitest" />
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { fileURLToPath, URL } from "node:url";

const pkg = (p: string) => fileURLToPath(new URL(p, import.meta.url));

// Workspace packages are consumed as TypeScript source through aliases.
// Keep these in sync with "paths" in tsconfig.json.
const alias = {
  "@dailydrop/game-core": pkg("./packages/game-core/src/index.ts"),
  "@dailydrop/rarity-engine": pkg("./packages/rarity-engine/src/index.ts"),
  "@dailydrop/story-engine": pkg("./packages/story-engine/src/index.ts"),
  "@dailydrop/validation": pkg("./packages/validation/src/index.ts"),
  "@dailydrop/game-rare-crimes": pkg("./packages/games/rare-crimes/src/index.ts"),
};

export default defineConfig({
  root: "apps/web",
  publicDir: "public",
  plugins: [react()],
  resolve: { alias },
  server: { port: 5173, strictPort: true },
  preview: { port: 4173, strictPort: true },
  build: { outDir: "../../dist", emptyOutDir: true },
  test: {
    root: ".",
    environment: "jsdom",
    globals: true,
    setupFiles: ["./tests/setup.ts"],
    include: ["packages/**/*.test.ts", "packages/**/*.test.tsx", "apps/web/src/**/*.test.tsx", "apps/web/src/**/*.test.ts"],
  },
});

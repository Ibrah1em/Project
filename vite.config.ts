import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcssPlugin from "@tailwindcss/vite";

export default defineConfig({
  plugins: [
    tsconfigPaths(),
    tailwindcssPlugin(),
    tanstackStart({
      devtools: true,
    }),
    // react's vite plugin must come after the TanStack Start plugin
    viteReact(),
  ],
  ssr: {
    noExternal: ["sonner"],
  },
});

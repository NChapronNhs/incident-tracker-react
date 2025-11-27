import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import path from "node:path";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  return {
    plugins: [react(), tsconfigPaths(), tailwindcss()],
    server: {
      port: 8080,
    },
    define: {
      "process.env.NODE_ENV": JSON.stringify(mode),
    },
  };
});

import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), tailwindcss()],

  resolve: {
    alias: {
      "@url-shortner/core": path.resolve(__dirname, "../../packages/core"),
      "@": path.resolve(__dirname, "./src"),
      "@shared": path.resolve(__dirname, "./src/modules/shared"),
      "@home": path.resolve(__dirname, "./src/modules/home"),
      "@lib": path.resolve(__dirname, "./src/lib"),
    },
  },
});

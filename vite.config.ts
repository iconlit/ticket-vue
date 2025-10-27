import path from "path";
import { defineConfig, loadEnv } from "vite";
import vue from "@vitejs/plugin-vue";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, ".", "");
  return {
    server: {
      port: 5000,
      host: "0.0.0.0",
      strictPort: true,
    },
    plugins: [vue(), tailwindcss()],
    define: {
      "process.env.API_KEY": JSON.stringify(env.API_KEY),
      "process.env._API_KEY": JSON.stringify(env.API_KEY),
    },
    resolve: {
      alias: {
        "@": path.resolve(__dirname, "./src"),
      },
    },
  };
});

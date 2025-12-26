import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: "./src/index.js",
      name: "ZForm",
      fileName: "index"
    },
    rollupOptions: {
      external: ["react", "react-dom", "zustand", "immer", "react/jsx-runtime"],
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
          zustand: "zustand",
          immer: "immer",
          "react/jsx-runtime": "jsxRuntime"
        }
      }
    }
  }
});

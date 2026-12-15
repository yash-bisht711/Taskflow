import {defineConfig} from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins:[react({jsxRuntime:"automatic"})],
  server:{
    port:5173,
    strictPort:true,
    proxy:{
      "/api":"http://localhost:5000",
      "/uploads":"http://localhost:5000"
    }
  },
  base: '/',
});

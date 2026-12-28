import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import svgr from "vite-plugin-svgr";
import { VitePWA } from "vite-plugin-pwa";

// https://vitejs.dev/config/
export default defineConfig({
  base: "/",
  legacy: {
    // react-fullpage, react-multi-carousel and react-countup only ship CommonJS
    // builds, whose default import is not unwrapped by Vite 8 without this.
    inconsistentCjsInterop: true,
  },
  plugins: [
    react(),
    svgr(),
    VitePWA({
      srcDir: "src",
      filename: "service-worker.ts",
      strategies: "injectManifest",
      // The app uses public/manifest.json, linked in index.html.
      manifest: false,
    }),
  ],
});

import { defineConfig } from "vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import tsconfigPaths from "vite-tsconfig-paths";
import { VitePWA } from "vite-plugin-pwa";
import { nitro } from "nitro/vite";

export default defineConfig({
  plugins: [
    tanstackStart({ server: { entry: "server" } }),
    nitro(),
    viteReact(),
    tailwindcss(),
    tsconfigPaths(),
    VitePWA({
      strategies: "generateSW",
      injectRegister: null,
      registerType: "autoUpdate",
      filename: "sw.js",
      devOptions: { enabled: false },
      workbox: {
        navigateFallback: "/app.html",
        navigateFallbackDenylist: [/^\/api\//, /^\/~oauth/],
        runtimeCaching: [
          { urlPattern: ({ request }) => request.mode === "navigate", handler: "NetworkFirst", options: { cacheName: "alyaseen-pages", networkTimeoutSeconds: 3 } },
          { urlPattern: ({ url, request }) => url.origin === self.location.origin && ["script", "style", "image", "font"].includes(request.destination), handler: "CacheFirst", options: { cacheName: "alyaseen-assets", expiration: { maxEntries: 80, maxAgeSeconds: 2592000 } } },
          { urlPattern: ({ url }) => (url.hostname === "mp3quran.net" || url.hostname.endsWith(".mp3quran.net") || url.hostname.endsWith(".islamcan.com") || ["download.quranicaudio.com", "cdn.islamic.network"].includes(url.hostname)) && url.pathname.endsWith(".mp3"), handler: "CacheFirst", options: { cacheName: "alyaseen-audio", rangeRequests: true, expiration: { maxEntries: 30, maxAgeSeconds: 7776000 } } },
        ],
      },
    }),
  ],
});

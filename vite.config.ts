import { defineConfig } from "@lovable.dev/vite-tanstack-config";

const isVercel = Boolean(process.env["VERCEL"]);

export default defineConfig({
  nitro: {
    preset: isVercel ? "vercel" : "node-server",
  },
  vite: {
    server: {
      host: "0.0.0.0",
      port: 3000,
      allowedHosts: true,
      ...(process.env["DISABLE_HMR"] === "true" ? { hmr: false } : {}),
    },
  },
  tanstackStart: {
    server: { entry: "server" },
    router: {
      autoCodeSplitting: false,
      codeSplittingOptions: {
        defaultBehavior: [],
      },
    },
  },
});

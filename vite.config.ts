import { defineConfig } from "@lovable.dev/vite-tanstack-config";

export default defineConfig({
  vite: {
    base: "/demo/",
  },

  tanstackStart: {
    server: { entry: "server" },
  },
});
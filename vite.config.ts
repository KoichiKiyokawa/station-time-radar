import { defineConfig } from "vite-plus";
import solid from "@solidjs/vite-plugin";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  plugins: [solid(), tailwindcss()],
  test: {
    environment: "jsdom",
  },
});

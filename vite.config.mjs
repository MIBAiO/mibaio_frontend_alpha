import { defineConfig, transformWithEsbuild } from "vite";
import { staticPageMetadata } from "./scripts/static-page-metadata.mjs";

export default defineConfig({
  plugins: [
    staticPageMetadata(),
    {
      name: "wowjs-module",
      enforce: "pre",
      transform(code, id) {
        if (id.split("?")[0].endsWith("/wowjs/dist/wow.js")) {
          // WOW ships as a classic script that assigns its constructor to top-level this.
          const moduleCode = code.replace(/\.call\(this\);\s*$/, ".call(wow);");
          return `const wow = { getComputedStyle: window.getComputedStyle.bind(window) };\n${moduleCode}\nexport default wow;`;
        }
      },
    },
    {
      name: "jsx-in-source-js",
      enforce: "pre",
      transform(code, id) {
        if (/[/\\]src[/\\].+\.js$/.test(id) && !id.includes("/node_modules/")) {
          return transformWithEsbuild(code, id, { loader: "jsx", jsx: "automatic" });
        }
      },
    },
  ],
  esbuild: { jsx: "automatic" },
  optimizeDeps: {
    exclude: ["wowjs"],
    esbuildOptions: { loader: { ".js": "jsx" } },
  },
  build: {
    manifest: "asset-manifest.json",
    rollupOptions: {
      onwarn(warning, warn) {
        if (warning.code !== "MODULE_LEVEL_DIRECTIVE" || !warning.id?.includes("/node_modules/")) {
          warn(warning);
        }
      },
    },
  },
});

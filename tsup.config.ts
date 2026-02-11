import { defineConfig } from "tsup";

export default defineConfig({
  format: ["cjs", "esm"],
  entry: ["src/index.ts"],
  minify: true,
  splitting: true,
  dts: true,
  sourcemap: true,
});

export const bin = defineConfig({
  format: ["cjs"],
  entry: ["src/cli-bin.ts"],
  banner: { js: "#!/usr/bin/env node" },
  clean: false,
  dts: false,
});
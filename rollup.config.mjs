import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";
import replace from "@rollup/plugin-replace";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync("./package.json", "utf8"));

export default {
  input: "src/glowline.ts",
  output: { file: "dist/glowline.js", format: "es", inlineDynamicImports: true },
  plugins: [
    replace({ preventAssignment: true, __VERSION__: JSON.stringify(pkg.version) }),
    resolve(),
    typescript({ include: ["src/**/*.ts"], noEmit: false, outDir: undefined, declaration: false }),
    terser({ format: { comments: false } }),
  ],
};

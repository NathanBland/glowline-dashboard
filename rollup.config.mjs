import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";
import replace from "@rollup/plugin-replace";
import { readFileSync } from "node:fs";

const pkg = JSON.parse(readFileSync("./package.json", "utf8"));

// The bundle includes Lit, whose BSD-3-Clause license asks that its notice ship
// with binary forms. NOTICE.md has the full text.
const banner = `/*! Glowline ${pkg.version} | MIT | https://github.com/NathanBland/glowline-dashboard
 * Includes Lit, Copyright (c) 2017 Google LLC, BSD-3-Clause. See NOTICE.md. */`;

export default {
  input: "src/glowline.ts",
  output: { file: "dist/glowline.js", format: "es", inlineDynamicImports: true, banner },
  plugins: [
    replace({ preventAssignment: true, __VERSION__: JSON.stringify(pkg.version) }),
    resolve(),
    typescript({ include: ["src/**/*.ts"], noEmit: false, outDir: undefined, declaration: false }),
    terser({ format: { comments: /^!/ } }),
  ],
};

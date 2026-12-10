// Builds the demo page bundle (demo/dist/demo.js); not part of the release.
import resolve from "@rollup/plugin-node-resolve";
import typescript from "@rollup/plugin-typescript";
import replace from "@rollup/plugin-replace";

export default {
  input: "demo/demo.ts",
  output: { file: "demo/dist/demo.js", format: "es", inlineDynamicImports: true },
  plugins: [
    replace({ preventAssignment: true, __VERSION__: JSON.stringify("demo") }),
    resolve(),
    typescript({ include: ["src/**/*.ts", "demo/**/*.ts"], noEmit: false, outDir: undefined, declaration: false }),
  ],
};

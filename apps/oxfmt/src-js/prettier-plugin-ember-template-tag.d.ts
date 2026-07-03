// `prettier-plugin-ember-template-tag` does not ship type definitions.
// It is a CJS module exposing the standard Prettier plugin surface
// (`languages`, `options`, `parsers`, `printers`).
declare module "prettier-plugin-ember-template-tag" {
  import type { Plugin } from "prettier";

  const plugin: Plugin;
  export = plugin;
}

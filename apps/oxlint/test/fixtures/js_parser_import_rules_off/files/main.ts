// Regression test for the module-graph fix: a custom-parser file with ALL native
// rules turned off (see `.oxlintrc.json` override) must still enter the module graph,
// otherwise `import/no-cycle` here cannot see the cycle passing through it.
//
// Cycle: main.ts -> c.custom -> main.ts. `c.custom` has `import/no-cycle` disabled, so
// it has no native rules of its own; the fix builds its shadow anyway so it joins the
// graph. Without the fix, `c.custom` is absent from the graph and the cycle goes
// undetected (a false negative).
import { c } from "./c.custom";

export const main = `main ${c}`;

// Cycle passing through both a native file and a custom-parser file:
// main.ts -> c.custom -> main.ts. Detecting it requires the module graph to
// resolve custom-parser files in both directions (as importer and importee).
import { c } from "./c.custom";

export const main = `main ${c}`;

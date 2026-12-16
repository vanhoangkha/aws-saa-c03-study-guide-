import { copyFileSync, mkdirSync, mkdtempSync, renameSync, rmSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = fileURLToPath(new URL("../", import.meta.url));
const output = join(root, "dist");
const staging = mkdtempSync(join(root, ".site-"));
const files = [
  "index.html", "LICENSE", "NOTICE",
  "assets/cloud.svg", "assets/site.css", "assets/site.js", "assets/simulator.css",
  "simulator/index.html", "simulator/questions.js", "simulator/app.js",
];

try {
  for (const file of files) {
    const target = join(staging, file);
    mkdirSync(dirname(target), { recursive: true });
    copyFileSync(join(root, file), target);
  }
  rmSync(output, { recursive: true, force: true });
  renameSync(staging, output);
  console.log('Staged %d public files in dist/', files.length);
} finally {
  rmSync(staging, { recursive: true, force: true });
}

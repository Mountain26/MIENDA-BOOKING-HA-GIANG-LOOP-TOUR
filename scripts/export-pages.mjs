import { spawnSync } from "node:child_process";
import { readdir, copyFile } from "node:fs/promises";
import path from "node:path";

const build = spawnSync(process.execPath, ["node_modules/next/dist/bin/next", "build"], {
  stdio: "inherit",
  env: { ...process.env, GITHUB_PAGES: "true" },
});
if (build.status !== 0) process.exit(build.status ?? 1);

// Next 16.4 exports nested segment filenames with backslashes on Windows.
// Browsers request dotted filenames. Linux exports already have this shape.
async function normalizeSegments(directory, segmentRoot) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = path.join(directory, entry.name);
    const root = segmentRoot ?? (entry.isDirectory() && entry.name.startsWith("__next.") ? file : undefined);
    if (entry.isDirectory()) await normalizeSegments(file, root);
    else if (segmentRoot && entry.name.endsWith(".txt")) {
      const name = path.relative(path.dirname(segmentRoot), file).split(path.sep).join(".");
      await copyFile(file, path.join(path.dirname(segmentRoot), name));
    }
  }
}
await normalizeSegments("out");

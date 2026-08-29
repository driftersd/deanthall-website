import { cp, mkdir, readdir, rm } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Mirrors the Vite client bundle for the managed static-asset packaging step.
 * The production Express server continues to serve the canonical bundle from dist/.
 */
export async function buildStaticPackage(projectRoot = process.cwd()) {
  const distDir = path.join(projectRoot, "dist");
  const packageDir = path.join(distDir, "public");

  await rm(packageDir, { recursive: true, force: true });
  await mkdir(packageDir, { recursive: true });

  const entries = await readdir(distDir, { withFileTypes: true });
  await Promise.all(
    entries
      .filter(entry => entry.name !== "index.js" && entry.name !== "public")
      .map(entry =>
        cp(path.join(distDir, entry.name), path.join(packageDir, entry.name), {
          recursive: entry.isDirectory(),
          force: true,
        })
      )
  );
}

const invokedAsScript = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (invokedAsScript) {
  buildStaticPackage().catch(error => {
    console.error(error);
    process.exitCode = 1;
  });
}

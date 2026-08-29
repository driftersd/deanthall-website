import { afterEach, describe, expect, it } from "vitest";
import { mkdtemp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { buildStaticPackage } from "./prepare-static-package.mjs";

describe("managed static package preparation", () => {
  let projectRoot: string | undefined;

  afterEach(async () => {
    if (projectRoot) {
      await rm(projectRoot, { recursive: true, force: true });
      projectRoot = undefined;
    }
  });

  it("mirrors client output for packaging without moving the server bundle from dist", async () => {
    projectRoot = await mkdtemp(path.join(tmpdir(), "dean-hall-package-"));
    const distDir = path.join(projectRoot, "dist");
    await mkdir(path.join(distDir, "assets"), { recursive: true });
    await writeFile(path.join(distDir, "index.html"), "<main>Dean T. Hall</main>");
    await writeFile(path.join(distDir, "assets", "site.js"), "export {};");
    await writeFile(path.join(distDir, "index.js"), "server bundle");

    await buildStaticPackage(projectRoot);

    await expect(readFile(path.join(distDir, "public", "index.html"), "utf8")).resolves.toBe(
      "<main>Dean T. Hall</main>"
    );
    await expect(readFile(path.join(distDir, "public", "assets", "site.js"), "utf8")).resolves.toBe(
      "export {};"
    );
    await expect(readFile(path.join(distDir, "index.js"), "utf8")).resolves.toBe("server bundle");
  });
});

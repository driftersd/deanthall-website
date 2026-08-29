import { afterEach, describe, expect, it } from "vitest";
import type { Server } from "node:http";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";
import { createApp, productionStaticPathFromBundledServer } from "./index";

describe("production static serving", () => {
  let server: Server | undefined;
  let tempDir: string | undefined;

  afterEach(async () => {
    if (server) {
      await new Promise<void>((resolve, reject) => {
        server?.close(error => (error ? reject(error) : resolve()));
      });
      server = undefined;
    }

    if (tempDir) {
      await rm(tempDir, { recursive: true, force: true });
      tempDir = undefined;
    }
  });

  it("serves static Vite output and falls back to index.html for deep links", async () => {
    tempDir = await mkdtemp(path.join(tmpdir(), "dean-hall-production-"));
    await mkdir(path.join(tempDir, "assets"));
    await writeFile(path.join(tempDir, "index.html"), "<main>Dean T. Hall</main>");
    await writeFile(path.join(tempDir, "assets", "site.css"), "body { color: black; }");

    const app = createApp(tempDir);
    server = await new Promise<Server>(resolve => {
      const started = app.listen(0, () => resolve(started));
    });

    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Expected a TCP listener");
    const baseUrl = `http://127.0.0.1:${address.port}`;

    const home = await fetch(`${baseUrl}/`);
    const deepLink = await fetch(`${baseUrl}/research`);
    const asset = await fetch(`${baseUrl}/assets/site.css`);

    await expect(home.text()).resolves.toBe("<main>Dean T. Hall</main>");
    await expect(deepLink.text()).resolves.toBe("<main>Dean T. Hall</main>");
    await expect(asset.text()).resolves.toBe("body { color: black; }");
  });

  it("keeps the source document URLs available through managed storage", async () => {
    const app = createApp(tmpdir());
    server = await new Promise<Server>(resolve => {
      const started = app.listen(0, () => resolve(started));
    });

    const address = server.address();
    if (!address || typeof address === "string") throw new Error("Expected a TCP listener");
    const response = await fetch(`http://127.0.0.1:${address.port}/dean-hall-cv.pdf`, {
      redirect: "manual",
    });

    expect(response.status).toBe(307);
    expect(response.headers.get("location")).toBe(
      "/manus-storage/dean-hall-cv_5dd97974.pdf"
    );
  });

  it("resolves the bundled server directory as the production static directory", () => {
    expect(productionStaticPathFromBundledServer("/srv/app/dist/index.js")).toBe(
      "/srv/app/dist"
    );
  });
});

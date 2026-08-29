import express from "express";
import { createServer } from "http";
import path from "path";
import { fileURLToPath, pathToFileURL } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export const sourceAssetRedirects = {
  "/belief-in-election-conspiracies.pdf": "/manus-storage/belief-in-election-conspiracies_dc955e99.pdf",
  "/dean-hall-cv.pdf": "/manus-storage/dean-hall-cv_5dd97974.pdf",
  "/favicon.ico": "/manus-storage/favicon_7fa241a9.ico",
  "/precautionary-principle-of-dignity.pdf": "/manus-storage/precautionary-principle-of-dignity_4bce2348.pdf",
} as const;

export function productionStaticPathFromBundledServer(serverEntryFile: string) {
  return path.dirname(serverEntryFile);
}

async function redirectStorageRequest(storageKey: string, res: express.Response) {
  const forgeBaseUrl = (process.env.BUILT_IN_FORGE_API_URL || "").replace(/\/+$/, "");
  const forgeKey = process.env.BUILT_IN_FORGE_API_KEY;

  if (!forgeBaseUrl || !forgeKey) {
    res.status(500).type("text/plain").send("Storage proxy not configured");
    return;
  }

  try {
    const forgeUrl = new URL("v1/storage/presign/get", `${forgeBaseUrl}/`);
    forgeUrl.searchParams.set("path", storageKey);
    const forgeResponse = await fetch(forgeUrl, {
      headers: { Authorization: `Bearer ${forgeKey}` },
    });

    if (!forgeResponse.ok) {
      res.status(502).type("text/plain").send("Storage backend error");
      return;
    }

    const { url } = (await forgeResponse.json()) as { url?: string };
    if (!url) {
      res.status(502).type("text/plain").send("Empty signed URL");
      return;
    }

    res.redirect(307, url);
  } catch {
    res.status(502).type("text/plain").send("Storage proxy error");
  }
}

export function createApp(staticPath = productionStaticPathFromBundledServer(__filename)) {
  const app = express();

  app.get("/manus-storage/*", async (req, res) => {
    const storageKey = (req.params as Record<string, string | undefined>)["0"];
    if (!storageKey) {
      res.status(400).type("text/plain").send("Missing storage key");
      return;
    }

    await redirectStorageRequest(storageKey, res);
  });

  for (const [sourcePath, storagePath] of Object.entries(sourceAssetRedirects)) {
    app.get(sourcePath, (_req, res) => res.redirect(307, storagePath));
  }

  app.use(express.static(staticPath));

  // Handle client-side routing by serving the Vite index built directly into dist/.
  app.get("*", (_req, res) => {
    res.sendFile(path.join(staticPath, "index.html"));
  });

  return app;
}

export async function startServer() {
  const app = createApp();
  const server = createServer(app);
  const port = process.env.PORT || 3000;

  server.listen(port, () => {
    console.log(`Server running on http://localhost:${port}/`);
  });
}

const launchedFile = process.argv[1];
if (launchedFile && import.meta.url === pathToFileURL(path.resolve(launchedFile)).href) {
  startServer().catch(console.error);
}

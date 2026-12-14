#!/usr/bin/env node
/**
 * Copy the standalone landing page into `public/` so the root route can serve
 * it as a static asset. `call-bhabhi/index.html` stays the single source.
 */
import { copyFileSync, existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const source = path.join(root, "call-bhabhi", "index.html");
const targets = [
  // Served by the Next.js rewrite in development and as a named static asset.
  path.join(root, "public", "call-bhabhi.html"),
  // Cloudflare serves the root "/" straight from this static asset, so the
  // landing page works even when the Worker cannot render a request.
  path.join(root, "public", "index.html"),
];

if (existsSync(source)) {
  for (const target of targets) copyFileSync(source, target);
  console.log("> Synced call-bhabhi/index.html → public/index.html + public/call-bhabhi.html");
}

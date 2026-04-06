import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const envPath = path.join(root, ".env");

for (const line of fs.readFileSync(envPath, "utf8").split("\n")) {
  const t = line.trim();
  if (!t || t.startsWith("#")) continue;
  const i = t.indexOf("=");
  if (i === -1) continue;
  const k = t.slice(0, i).trim();
  let v = t.slice(i + 1).trim();
  if (
    (v.startsWith('"') && v.endsWith('"')) ||
    (v.startsWith("'") && v.endsWith("'"))
  ) {
    v = v.slice(1, -1);
  }
  if (!process.env[k]) process.env[k] = v;
}

const projectId = process.argv[2];
const screenId = process.argv[3];
if (!projectId || !screenId) {
  console.error("Usage: node fetch-stitch-screen.mjs <projectId> <screenId>");
  process.exit(1);
}

const { stitch } = await import("@google/stitch-sdk");

process.env.STITCH_API_KEY =
  process.env.STITCH_API_KEY || process.env.GOOGLE_API_KEY;

const project = stitch.project(projectId);
const screen = await project.getScreen(screenId);
const htmlUrl = await screen.getHtml();
const imageUrl = await screen.getImage();

const outDir = path.join(root, "stitch-export");
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(
  path.join(outDir, "urls.json"),
  JSON.stringify({ htmlUrl, imageUrl }, null, 2)
);
console.log("Wrote stitch-export/urls.json");
console.log("HTML:", htmlUrl);
console.log("Image:", imageUrl);

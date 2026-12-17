import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { extname } from "node:path";

const token = process.env.CLOUDFLARE_API_TOKEN;
const account = "599cbc5a10bed4b414e4cfba6ccce6d4";
const base = "https://api.cloudflare.com/client/v4/accounts/" + account + "/workers";
const target = "/scripts/aws-saa-c03-study-guide";
const revision = execFileSync("git", ["rev-parse", "HEAD"], { encoding: "utf8" }).trim();
const types = { ".html": "text/html", ".css": "text/css", ".js": "application/javascript", ".svg": "image/svg+xml" };
const files = new Map();
const manifest = {};
for (const path of readdirSync("dist", { recursive: true, withFileTypes: true })) {
  if (!path.isFile()) continue;
  const name = path.parentPath.replaceAll("\\", "/").slice(4) + "/" + path.name;
  const data = readFileSync("dist" + name);
  const type = types[extname(name)] ?? "text/plain";
  const hash = createHash("sha256").update(type).update(data).digest("hex").slice(0, 32);
  manifest[name] = { hash, size: data.length };
  files.set(hash, new Blob([data.toString("base64")], { type }));
}
if (!manifest["/index.html"] || !manifest["/simulator/questions.js"]) throw new Error("Incomplete build");

async function send(path, body, auth = token, method = "POST") {
  const headers = { Authorization: "Bearer " + auth };
  if (typeof body === "string") headers["Content-Type"] = "application/json";
  const response = await fetch(base + path, { method, body, headers, redirect: "error" });
  const result = await response.json();
  if (!response.ok || !result.success) {
    throw new Error(path + " HTTP " + response.status + " " + JSON.stringify(result.errors));
  }
  return result.result;
}

const worker = readFileSync("scripts/cloudflare-worker.mjs");
if (process.argv.includes("--dry-run")) {
  console.log("Prepared", files.size, "assets for", target);
  process.exit(0);
}
if (!token) throw new Error("Missing Workers Builds deploy credential");
const session = await send(target + "/assets-upload-session", JSON.stringify({ manifest }));
let jwt = session.buckets.length ? null : session.jwt;
for (const bucket of session.buckets) {
  const form = new FormData();
  for (const hash of bucket) form.append(hash, files.get(hash), hash);
  const result = await send("/assets/upload?base64=true", form, session.jwt);
  jwt = result?.jwt ?? jwt;
}
if (!jwt) throw new Error("Asset upload incomplete");
const upload = new FormData();
upload.append("metadata", JSON.stringify({
  main_module: "worker.mjs",
  compatibility_date: "2025-09-01",
  bindings: [{ type: "assets", name: "ASSETS" }, { type: "plain_text", name: "REVISION", text: revision }],
  assets: { jwt, config: { serve_directly: false, html_handling: "auto-trailing-slash" } }
}));
upload.append("worker.mjs", new Blob([worker], { type: "application/javascript+module" }), "worker.mjs");
const deployed = await send(target, upload, token, "PUT");
console.log("Deployed", revision, deployed.deployment_id);

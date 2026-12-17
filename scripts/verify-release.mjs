import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { setTimeout as wait } from "node:timers/promises";

const origin = "https://saa.cloudsecop.net/";
const digest = data => createHash("sha256").update(data).digest("hex");
function buildManifest() {
  return readdirSync("dist", { recursive: true, withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => entry.parentPath.replaceAll("\\", "/") + "/" + entry.name)
    .map(path => [path.slice(5).replace(/index\.html$/, ""), digest(readFileSync(path))]);
}

if (process.argv.includes("--manifest")) {
  console.log(JSON.stringify(buildManifest()));
  process.exit(0);
}

const files = process.env.RELEASE_MANIFEST === undefined
  ? buildManifest()
  : JSON.parse(process.env.RELEASE_MANIFEST);
if (!Array.isArray(files) || !files.length) throw new Error("Missing release files");
for (const [path, hash] of files) {
  if (new URL(path, origin).origin !== new URL(origin).origin || !/^[a-f0-9]{64}$/.test(hash)) {
    throw new Error("Invalid release manifest");
  }
}

async function verify([path, expected]) {
  const url = new URL(path, origin);
  const get = target => fetch(target, {
    signal: AbortSignal.timeout(12000),
    redirect: "error",
    headers: { "User-Agent": "AWS-Study-Guide-Release-Check/1.0" }
  });
  let res = await get(url);
  if (res.status === 403) {
    // The custom zone may challenge non-browser clients on hosted runners.
    await res.body?.cancel();
    console.warn("::warning::Cloudflare returned 403 for " + url + ". Verifying the same Worker via workers.dev.");
    res = await get(new URL(path, "https://aws-saa-c03-study-guide.khavan.workers.dev/"));
  }
  if (process.env.EXPECTED_REVISION && res.headers.get("x-study-revision") !== process.env.EXPECTED_REVISION) {
    await res.body?.cancel();
    throw new Error("Waiting for revision " + process.env.EXPECTED_REVISION);
  }
  const body = Buffer.from(await res.arrayBuffer());
  const html = !path || path.endsWith("/");
  const actual = html ? res.headers.get("x-study-html-sha256") : digest(body);
  if (html && !body.includes(path ? "questions.js" : "assets/site.js")) {
    throw new Error("Missing application script at " + url);
  }
  if (!res.ok || res.headers.get("x-study-source") !== "assets" || actual !== expected) {
    throw new Error('Unexpected release at ' + url + ' (HTTP ' + res.status + ')');
  }
}

for (let attempt = 1; ; attempt++) {
  const results = await Promise.allSettled(files.map(verify));
  const failures = results.filter(result => result.status === "rejected");
  if (!failures.length) break;
  if (attempt === 28) throw new AggregateError(failures.map(f => f.reason), "Release mismatch");
  console.warn(failures[0].reason.message);
  await wait(10000);
}
console.log("Verified %d Cloudflare release files", files.length);

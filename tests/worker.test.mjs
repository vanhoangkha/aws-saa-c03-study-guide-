import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import worker from "../scripts/cloudflare-worker.mjs";

const request = (path, method = "GET") => new Request("https://saa.cloudsecop.net" + path, { method });
const noBackup = { ASSETS: { fetch: () => assert.fail("Unexpected fallback") } };

test("rejects unsupported methods and paths before contacting Pages", async t => {
  const origin = t.mock.method(globalThis, "fetch", () => new Response());
  const post = await worker.fetch(request("/", "POST"), noBackup);
  assert.equal(post.status, 405);
  assert.equal(post.headers.get("allow"), "GET, HEAD");
  for (const path of ["/.git/config", "/scripts/build-site.mjs", "/assets/a/b"]) {
    assert.equal((await worker.fetch(request(path), noBackup)).status, 404);
  }
  const redirect = await worker.fetch(request("/simulator"), noBackup);
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get("location"), request("/simulator/").url);
  assert.equal(origin.mock.callCount(), 0);
});

test("hashes the original HTML and forwards only the public path", async t => {
  const html = "<html>Study guide</html>";
  const origin = t.mock.method(globalThis, "fetch", () =>
    new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } }));
  const response = await worker.fetch(request("/?lang=vi"), noBackup);
  assert.equal(origin.mock.calls[0].arguments[0], "https://vanhoangkha.github.io/aws-saa-c03-study-guide-/");
  assert.equal(response.headers.get("x-study-source"), "pages");
  assert.equal(response.headers.get("x-study-html-sha256"), createHash("sha256").update(html).digest("hex"));
  assert.equal(await response.text(), html);
});

test("HEAD requests stay bodyless and origin 404s stay visible", async t => {
  t.mock.method(globalThis, "fetch", (_, { method }) =>
    new Response(null, { status: method === "HEAD" ? 200 : 404 }));
  const head = await worker.fetch(request("/", "HEAD"), noBackup);
  assert.equal(head.status, 200);
  assert.equal(head.body, null);
  assert.equal((await worker.fetch(request("/assets/missing.js"), noBackup)).status, 404);
});

for (const failure of ["timeout", "503"]) {
  test("identifies the backup snapshot on " + failure, async t => {
    t.mock.method(globalThis, "fetch", () => {
      if (failure === "timeout") throw new DOMException("Timeout", "TimeoutError");
      return new Response(null, { status: 503 });
    });
    const asset = request("/assets/site.js");
    const env = { ASSETS: { fetch: req => {
      assert.equal(req.url, asset.url);
      return new Response("backup");
    } } };
    const response = await worker.fetch(asset, env);
    assert.equal(response.headers.get("x-study-source"), "snapshot");
    assert.equal(await response.text(), "backup");
  });
}

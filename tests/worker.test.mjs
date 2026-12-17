import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import test from "node:test";
import worker from "../scripts/cloudflare-worker.mjs";

const request = (path, method = "GET") => new Request("https://saa.cloudsecop.net" + path, { method });
const env = fetch => ({ REVISION: "abc123", ASSETS: { fetch } });

test("rejects writes before reading assets", async () => {
  const post = await worker.fetch(request("/", "POST"), env(assert.fail));
  assert.equal(post.status, 405);
  assert.equal(post.headers.get("allow"), "GET, HEAD");
});

test("canonical simulator link preserves the query", async () => {
  const redirect = await worker.fetch(request("/simulator?lang=vi"), env(assert.fail));
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get("location"), request("/simulator/?lang=vi").url);
});

test("serves HTML from the binding without external requests", async t => {
  t.mock.method(globalThis, "fetch", () => assert.fail("Unexpected origin request"));
  const html = "<html>Study guide</html>";
  const response = await worker.fetch(request("/"), env(() =>
    new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } })));
  assert.equal(response.headers.get("x-study-source"), "assets");
  assert.equal(response.headers.get("x-study-revision"), "abc123");
  assert.equal(response.headers.get("x-study-html-sha256"), createHash("sha256").update(html).digest("hex"));
  assert.equal(await response.text(), html);
});

test("HEAD and conditional responses stay bodyless", async () => {
  for (const status of [200, 304]) {
    const res = await worker.fetch(request("/", "HEAD"), env(() => new Response(null, { status })));
    assert.equal(res.status, status);
    assert.equal(res.body, null);
  }
});

test("missing assets preserve 404", async () => {
  const res = await worker.fetch(request("/unknown"), env(() => new Response(null, { status: 404 })));
  assert.equal(res.status, 404);
});

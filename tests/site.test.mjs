import loadScripts from "./load-scripts.cjs";
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { JSDOM, VirtualConsole } from "jsdom";

const root = new URL("../", import.meta.url);
const read = path => readFileSync(new URL(path, root), "utf8");
const modules = readdirSync(root).filter(name => /^\d\d-/.test(name));
const base = "https://vanhoangkha.github.io/aws-saa-c03-study-guide-/";

test("Vietnamese guide, English switch and study links", t => {
  const errors = [];
  const dom = new JSDOM(read("index.html"), {
    url: base + "?lang=vi#start-here",
    runScripts: "dangerously",
    virtualConsole: new VirtualConsole().on("jsdomError", error => errors.push(error.message)),
    beforeParse(window) {
      window.HTMLElement.prototype.getBoundingClientRect = () => ({ top: 100 });
    }
  });
  t.after(() => dom.window.close());
  loadScripts(dom.window.document, "../");
  const { document } = dom.window;
  for (const lang of ["vi", "en"]) {
    if (lang === "en") document.querySelector(".languages [lang=en]").click();
    const panel = document.querySelector("[data-guide]:not([hidden])");
    assert.equal(panel.lang, lang);
    assert.equal(panel.querySelectorAll(".steps li").length, 3);
    assert.ok(panel.querySelector('a[href="simulator/index.html"]'));
  }
  assert.ok(document.querySelector('.sidebar-link.active[href="#home"]'));
  const menu = document.querySelector('.hamburger');
  const overlay = document.getElementById('overlay');
  const sidebar = document.getElementById('sidebar');
  for (const close of ['Escape', 'overlay']) {
    menu.click();
    assert.equal(menu.getAttribute('aria-expanded'), 'true');
    assert.ok(sidebar.classList.contains('open') && overlay.classList.contains('open'));
    if (close === 'Escape') {
      document.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key: close }));
      assert.equal(document.activeElement, menu);
    } else overlay.click();
    assert.equal(menu.getAttribute('aria-expanded'), 'false');
    assert.ok(!sidebar.classList.contains('open') && !overlay.classList.contains('open'));
  }
  assert.equal(document.querySelector('.sidebar-link[aria-current]').hash, '#home');
  for (const image of document.images) {
    assert.ok(existsSync(new URL(image.getAttribute("src"), root)), image.src);
  }
  for (const link of document.links) {
    const url = new URL(link.href);
    if (url.href.startsWith(base)) {
      const path = url.pathname.slice(new URL(base).pathname.length);
      if (path) assert.ok(existsSync(new URL(path, root)), path);
      else if (url.hash) assert.ok(document.getElementById(url.hash.slice(1)), link.href);
    }
    const file = url.pathname.match(/^\/vanhoangkha\/aws-saa-c03-study-guide-\/(?:blob|tree)\/master\/(.*)/);
    if (file) assert.ok(existsSync(new URL(file[1], root)), link.href);
  }
  dom.window.eval(read("simulator/questions.js"));
  const stats = document.querySelector(".hero-stats").textContent;
  assert.ok(stats.includes(modules.length + " Modules"));
  assert.ok(stats.includes(dom.window.QUESTIONS.length + " Questions"));
  assert.deepEqual(errors, []);
});

test("Mermaid parses every module diagram and the site reports the total", async t => {
  const dom = new JSDOM("");
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  t.after(() => {
    dom.window.close();
    delete globalThis.window;
    delete globalThis.document;
  });
  const { default: mermaid } = await import("mermaid");
  mermaid.initialize({ startOnLoad: false });
  let count = 0;
  for (const folder of modules) {
    const path = folder + "/DIAGRAMS.md";
    if (!existsSync(new URL(path, root))) continue;
    const text = read(path);
    const blocks = [...text.matchAll(/^```mermaid\s*([\s\S]*?)^```\s*$/gm)];
    assert.equal(blocks.length, text.match(/^```mermaid/gm)?.length, path);
    for (const [index, block] of blocks.entries()) {
      await assert.doesNotReject(mermaid.parse(block[1]), path + " diagram " + (index + 1));
      count++;
    }
  }
  assert.ok(count > 0 && read("index.html").includes(count + " Diagrams"));
  t.diagnostic(count + " diagrams parsed");
});

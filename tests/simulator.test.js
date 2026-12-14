const loadScripts = require("./load-scripts.cjs");
const test = require("node:test");
const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const { join } = require("node:path");
const { JSDOM, VirtualConsole } = require("jsdom");

test("full exam, weak-area drill and Compute practice", async (t) => {
  const read = name => readFileSync(join(__dirname, "../simulator", name), "utf8");
  const errors = [];
  const virtualConsole = new VirtualConsole();
  virtualConsole.on("jsdomError", error => errors.push(error.message));
  const dom = new JSDOM(read("index.html"), {
    runScripts: "dangerously",
    url: "http://localhost/",
    pretendToBeVisual: true,
    virtualConsole,
    beforeParse(w) {
      w.matchMedia = () => ({ matches: false });
      w.scrollTo = () => {};
      w.HTMLElement.prototype.scrollIntoView = () => {};
    }
  });
  t.after(() => dom.window.close());
  loadScripts(dom.window.document, "../simulator/");
  const { document } = dom.window;
  const get = selector => {
    const el = document.querySelector(selector);
    assert.ok(el, "Missing " + selector + " " + errors.join(", "));
    return el;
  };
  const click = selector => get(selector).click();
  const questions = dom.window.QUESTIONS;
  const cited = questions.filter(q => q.sources?.length);
  assert.equal(cited.length, questions.length);
  const revised = questions.find(q => q.revision > 1);
  assert.equal(dom.window.reviewQuestion(revised.id), undefined);
  assert.equal(dom.window.reviewQuestion(revised.id, revised.revision), revised);
  const original = questions.find(q => !q.revision);
  assert.equal(dom.window.reviewQuestion(original.id), original);
  for (const question of cited) {
    const view = document.createElement("div");
    view.innerHTML = dom.window.explHtml(question);
    const links = [...view.querySelectorAll("a")];
    assert.equal(links.length, question.sources.length, question.id);
    links.forEach((link, i) => assert.equal(link.href, question.sources[i]));
  }
  assert.ok(get("[data-m=weak]").disabled);
  click("[data-m=full]");
  assert.equal(dom.window.eval("S.qs.length"), 65);
  assert.equal(dom.window.eval("S.limit"), 7800);
  // Answer one question correctly and leave the rest for the weak-area drill.
  const first = dom.window.eval("S.qs[0]");
  const press = key => document.dispatchEvent(new dom.window.KeyboardEvent("keydown", { key }));
  for (const answer of first.answer) press("abcdef"[first.order.indexOf(answer)]);
  press("ArrowRight");
  assert.equal(dom.window.eval("S.i"), 1);
  click("#end2");
  click(".modal button.primary");
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(get(".ring .fail").textContent, "2%");
  click("#home");
  click("[data-m=weak]");
  click("#wgo");
  click(".opt");
  click("#check");
  assert.match(get(".expl").textContent, /Answer:/);
  click("#quit");
  click('[data-m=domain][data-d="Compute"]');
  click('.modal button[data-i="0"]');
  await new Promise(resolve => setImmediate(resolve));
  click("#resume");
  assert.match(get(".ttl").textContent, /Weak-area drill/);
  click("#quit");
  click('[data-m=domain][data-d="Compute"]');
  click(".modal button.primary");
  await new Promise(resolve => setImmediate(resolve));
  assert.match(get(".ttl").textContent, /Compute/);
  assert.deepEqual(errors, []);
});

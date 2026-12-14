const { readFileSync } = require("node:fs");
const { resolve } = require("node:path");

// Execute the local scripts in page order without network access.
module.exports = function loadScripts(document, directory) {
  for (const link of document.querySelectorAll('link[rel="stylesheet"]')) {
    if (new URL(link.href).origin !== document.location.origin) continue;
    readFileSync(resolve(__dirname, directory, link.getAttribute("href")), "utf8");
  }
  for (const source of document.querySelectorAll("script[src]")) {
    const script = document.createElement("script");
    script.textContent = readFileSync(resolve(__dirname, directory, source.getAttribute("src")), "utf8");
    source.replaceWith(script);
  }
};

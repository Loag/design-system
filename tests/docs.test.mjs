import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import { join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { Window } from "happy-dom";

const dist = fileURLToPath(new URL("../dist/", import.meta.url));

test("docs pages have static content and working links under a nested base", async () => {
  const { DOMParser } = new Window();
  const parser = new DOMParser();
  const pages = new Map([
    ["", "Getting started"],
    ["components/", "Components"],
    ["components/button/", "Button"],
    ["components/text-field/", "TextField"],
    ["components/dialog/", "Dialog"],
    ["components/table/", "Table"],
    ["gallery/", "Component gallery"],
  ]);

  for (const [path, title] of pages) {
    const html = await readFile(join(dist, path, "index.html"), "utf8");
    const document = parser.parseFromString(html, "text/html");
    assert.equal(document.title, `${title} | Design System`);
    assert.equal(document.querySelector("#root").dataset.page, path.replace(/\/$/, ""));
    if (path !== "gallery/") assert.equal(document.querySelector("h1").textContent, title);
    if (path === "components/") {
      assert.equal(document.querySelectorAll(".docs-component-card").length, 51);
    }

    for (const element of document.querySelectorAll("[href], [src]")) {
      const link = element.getAttribute("href") ?? element.getAttribute("src");
      const target = new URL(link, `https://example.test/reference/${path}`);
      assert.ok(target.pathname.startsWith("/reference/"), `${path}: ${link}`);
      if (link.startsWith("#")) {
        assert.ok(document.getElementById(target.hash.slice(1)), `${path}: ${link}`);
      } else {
        const file = target.pathname.slice("/reference/".length);
        await access(join(dist, file, file.endsWith("/") || file === "" ? "index.html" : ""));
      }
    }
  }
});

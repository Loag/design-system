import { mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { pages } from "../dist/.prerender/prerender.js";

const template = await readFile("dist/index.html", "utf8");

for (const { path, title, html } of pages) {
  const destination = path ? `dist/${path}` : "dist";
  const prefix = "../".repeat(path.split("/").filter(Boolean).length);
  const page = template
    .replace(/((?:src|href)=")\.\//g, `$1${prefix || "./"}`)
    .replace(/<title>.*?<\/title>/, () => `<title>${title} | Design System</title>`)
    .replace('<div id="root"></div>', () => `<div id="root" data-page="${path}">${html}</div>`);
  await mkdir(destination, { recursive: true });
  await writeFile(`${destination}/index.html`, page);
}

await rm("dist/.prerender", { recursive: true });

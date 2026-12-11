import assert from "node:assert/strict";
import test from "node:test";
import {
  mkdtemp, mkdir, symlink, writeFile, rm, readFile, readdir,
} from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { Window } from "happy-dom";
const exec = promisify(execFile);
const root = fileURLToPath(new URL("../", import.meta.url));

test("the packed library builds and renders in a separate React consumer", async () => {
  const directory = await mkdtemp(join(tmpdir(), "design-system-consumer-"));
  try {
    await writeFile(
      join(directory, "package.json"),
      JSON.stringify({ name: "design-system-consumer", private: true, type: "module" }),
    );
    const npmOptions = {
      cwd: directory,
      env: { ...process.env, npm_config_cache: join(directory, "npm-cache") },
    };
    const npm = (...args) =>
      process.env.npm_execpath
        ? exec(process.execPath, [process.env.npm_execpath, ...args], npmOptions)
        : exec("npm", args, npmOptions);
    const { stdout } = await npm(
      "pack", join(root, "dist-library"), "--json", "--offline",
    );
    const [{ filename, files }] = JSON.parse(stdout);
    assert.ok(files.some(({ path }) => path === "LICENSE"));
    await npm(
      "install", `./${filename}`, "--offline", "--legacy-peer-deps",
      "--no-audit", "--no-fund",
    );

    // Use the repo's React versions without fetching any consumer dependencies.
    await mkdir(join(directory, "node_modules", "@types"), { recursive: true });
    for (const dependency of ["react", "react-dom", "@types/react", "@types/react-dom"]) {
      await symlink(
        join(root, "node_modules", dependency),
        join(directory, "node_modules", dependency),
        "junction",
      );
    }

    const packageSource = await readFile(
      join(directory, "node_modules", "@loag", "design-system", "index.js"),
      "utf8",
    );
    assert.match(packageSource, /^"use client";/);
    assert.equal(packageSource.match(/^"use client";/gm)?.length, 1);
    await writeFile(
      join(directory, "consumer.tsx"),
      `
import { DesignSystemProvider, Button, TextField, Table, Combobox, type ButtonProps } from "@loag/design-system";
const props: ButtonProps = { variant: "secondary", loading: false };
const app = <DesignSystemProvider theme="daylight"><Button {...props}>Save</Button><TextField label="Name" required /><Combobox label="Team" options={[{value:"a",label:"A"}]} value="a" onValueChange={value => value.toUpperCase()} /><Table caption="Records" rows={[{id:"a",count:2}]} rowKey={row=>row.id} columns={[{key:"count",header:"Count",cell:row=>row.count}]} /></DesignSystemProvider>;
export { app };
`,
    );
    await writeFile(
      join(directory, "main.ts"),
      `import { createRoot } from "react-dom/client";
import "@loag/design-system/styles.css";
import { app } from "./consumer.js";
createRoot(document.getElementById("root")!).render(app);
`,
    );
    await writeFile(
      join(directory, "index.html"),
      '<div id="root"></div><script type="module" src="/main.ts"></script>',
    );
    const parser = new (new Window().DOMParser)();
    const examples = [];
    for (const page of ["", "button", "text-field", "dialog", "table"]) {
      const path = page ? `components/${page}/index.html` : "index.html";
      const html = await readFile(join(root, "dist", path), "utf8");
      const document = parser.parseFromString(html, "text/html");
      const snippets = [...document.querySelectorAll("pre code")];
      const source = snippets.find(({ textContent }) =>
        textContent.startsWith('"use client";'),
      )?.textContent;
      assert.ok(source, `the docs page ${path} has a React example`);
      const file = `docs-${page || "quickstart"}.tsx`;
      await writeFile(join(directory, file), source);
      examples.push(file);
    }
    await exec(
      process.execPath,
      [
        join(root, "node_modules/typescript/bin/tsc"),
        "--noEmit",
        "--strict",
        "--noUncheckedSideEffectImports",
        "--target",
        "ES2022",
        "--module",
        "NodeNext",
        "--moduleResolution",
        "NodeNext",
        "--jsx",
        "react-jsx",
        "--types",
        "react",
        "main.ts",
        ...examples,
      ],
      { cwd: directory },
    );
    const vite = join(root, "node_modules/vite/bin/vite.js");
    await exec(process.execPath, [vite, "build"], { cwd: directory });
    const assets = join(directory, "dist", "assets");
    const css = (await readdir(assets)).find((file) => file.endsWith(".css"));
    assert.ok(css, "the production app emits the imported stylesheet");
    assert.match(await readFile(join(assets, css), "utf8"), /\.ds-button/);

    await exec(
      process.execPath,
      [vite, "build", "--ssr", "consumer.tsx", "--outDir", "dist-ssr"],
      { cwd: directory },
    );
    const loaded = await exec(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        'import { renderToString } from "react-dom/server"; import { app } from "./dist-ssr/consumer.js"; console.log(renderToString(app))',
      ],
      { cwd: directory },
    );
    assert.match(loaded.stdout, /<caption>Records<\/caption>/);
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

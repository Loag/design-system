import { copyFile, readFile, writeFile } from "node:fs/promises";

const { version, license } = JSON.parse(await readFile("package.json", "utf8"));

await copyFile(
  "design-system/components/styles.css",
  "dist-library/styles.css",
);
await copyFile("design-system/COMPONENTS.md", "dist-library/README.md");
await copyFile("LICENSE", "dist-library/LICENSE");
await writeFile("dist-library/types/styles.css.d.ts", "export {};\n");
await writeFile(
  "dist-library/package.json",
  JSON.stringify(
    {
      name: "@loag/design-system",
      version,
      license,
      repository: {
        type: "git",
        url: "git+https://github.com/Loag/design-system.git",
      },
      publishConfig: { registry: "https://npm.pkg.github.com" },
      type: "module",
      description:
        "React components with TypeScript declarations and built-in Midnight and Daylight themes.",
      main: "./index.js",
      module: "./index.js",
      types: "./types/index.d.ts",
      exports: {
        ".": { types: "./types/index.d.ts", import: "./index.js" },
        "./styles.css": {
          types: "./types/styles.css.d.ts",
          default: "./styles.css",
        },
      },
      sideEffects: ["*.css"],
      peerDependencies: { react: "^19.0.0" },
      files: ["index.js", "styles.css", "types", "README.md"],
    },
    null,
    2,
  ) + "\n",
);

// Make declaration imports resolve in both bundler and NodeNext consumers.
const { readdir, stat } = await import("node:fs/promises");
const { dirname, join } = await import("node:path");
async function declarations(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const file = join(directory, entry.name);
    if (entry.isDirectory()) {
      await declarations(file);
      continue;
    }
    if (!file.endsWith(".d.ts")) continue;
    let source = await readFile(file, "utf8");
    for (const match of [...source.matchAll(/from "(\.[^"]+)"/g)]) {
      const target = join(dirname(file), match[1]);
      const directoryTarget = await stat(target).then(
        (value) => value.isDirectory(),
        () => false,
      );
      source = source.replace(
        match[0],
        `from "${match[1]}${directoryTarget ? "/index.js" : ".js"}"`,
      );
    }
    await writeFile(file, source);
  }
}
await declarations("dist-library/types");

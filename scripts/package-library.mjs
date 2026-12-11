import { copyFile, writeFile } from "node:fs/promises";
await copyFile(
  "design-system/components/styles.css",
  "dist-library/styles.css",
);
await copyFile("design-system/COMPONENTS.md", "dist-library/README.md");
await writeFile("dist-library/types/styles.css.d.ts", "export {};\n");
await writeFile(
  "dist-library/package.json",
  JSON.stringify(
    {
      name: "@common-core/react",
      version: "0.1.0",
      type: "module",
      description:
        "Common core React components with the approved Arcade design foundations.",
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
const { readdir, readFile, stat } = await import("node:fs/promises");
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

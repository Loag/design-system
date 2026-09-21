import { readFile, access } from "node:fs/promises";
import ts from "typescript";
const cache = new Map();
async function resolveSource(specifier, parent) {
  const base = new URL(specifier, parent);
  for (const suffix of ["", ".ts", ".tsx", "/index.tsx", "/index.ts"]) {
    const candidate = new URL(base.href + suffix);
    try {
      await access(candidate);
      if (suffix || /\.[cm]?[jt]sx?$/.test(candidate.pathname))
        return candidate;
    } catch {
      /* try next source extension */
    }
  }
  throw new Error(`Cannot resolve ${specifier} from ${parent}`);
}
export async function loadSource(url) {
  return import(await compile(url));
}
async function compile(url) {
  const key = url.href;
  if (key.endsWith("/design-system/components/index.tsx"))
    return new URL("../dist-library/index.js", import.meta.url).href;
  if (cache.has(key)) return cache.get(key);
  const work = (async () => {
    const source = await readFile(url, "utf8");
    let js = ts.transpileModule(source, {
      compilerOptions: {
        jsx: ts.JsxEmit.ReactJSX,
        target: ts.ScriptTarget.ES2022,
        module: ts.ModuleKind.ESNext,
      },
    }).outputText;
    for (const match of [...js.matchAll(/from\s+"([^"]+)"/g)]) {
      const specifier = match[1];
      const dependency = specifier.startsWith(".")
        ? await compile(await resolveSource(specifier, url))
        : import.meta.resolve(specifier);
      js = js.replace(match[0], `from ${JSON.stringify(dependency)}`);
    }
    return `data:text/javascript;base64,${Buffer.from(js).toString("base64")}`;
  })();
  cache.set(key, work);
  return work;
}

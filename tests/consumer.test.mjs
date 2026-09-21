import assert from "node:assert/strict";
import test from "node:test";
import { mkdtemp, mkdir, symlink, writeFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
const exec = promisify(execFile);
const root = fileURLToPath(new URL("../", import.meta.url));

test("package declarations work for a separate NodeNext React consumer", async () => {
  const directory = await mkdtemp(join(tmpdir(), "common-core-consumer-"));
  try {
    await mkdir(join(directory, "node_modules", "@common-core"), {
      recursive: true,
    });
    await mkdir(join(directory, "node_modules", "@types"), { recursive: true });
    await symlink(
      join(root, "dist-library"),
      join(directory, "node_modules", "@common-core", "react"),
    );
    await symlink(
      join(root, "node_modules", "react"),
      join(directory, "node_modules", "react"),
    );
    await symlink(
      join(root, "node_modules", "@types", "react"),
      join(directory, "node_modules", "@types", "react"),
    );
    await writeFile(
      join(directory, "package.json"),
      JSON.stringify({ type: "module" }),
    );
    await writeFile(
      join(directory, "consumer.tsx"),
      `
import { DesignSystemProvider, Button, TextField, Table, Combobox, type ButtonProps } from "@common-core/react";
const props: ButtonProps = { variant: "secondary", loading: false };
const app = <DesignSystemProvider theme="daylight"><Button {...props}>Save</Button><TextField label="Name" required /><Combobox label="Team" options={[{value:"a",label:"A"}]} value="a" onValueChange={value => value.toUpperCase()} /><Table caption="Records" rows={[{id:"a",count:2}]} rowKey={row=>row.id} columns={[{key:"count",header:"Count",cell:row=>row.count}]} /></DesignSystemProvider>;
void app;
`,
    );
    const result = await exec(
      process.execPath,
      [
        join(root, "node_modules/typescript/bin/tsc"),
        "--noEmit",
        "--strict",
        "--skipLibCheck",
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
        join(directory, "consumer.tsx"),
      ],
      { cwd: directory },
    );
    assert.equal(result.stdout, "");
    const loaded = await exec(
      process.execPath,
      [
        "--input-type=module",
        "-e",
        'import { Button } from "@common-core/react"; console.log(typeof Button)',
      ],
      { cwd: directory },
    );
    assert.equal(loaded.stdout.trim(), "function");
  } finally {
    await rm(directory, { recursive: true, force: true });
  }
});

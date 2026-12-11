import assert from "node:assert/strict";
import { readFile, access } from "node:fs/promises";
import test from "node:test";
import React from "react";
import { renderToStaticMarkup } from "react-dom/server";
import * as DS from "../dist-library/index.js";
import { loadSource } from "./load-source.mjs";
const render = (component, props = {}) =>
  renderToStaticMarkup(React.createElement(component, props));
const h = React.createElement;

test("catalog has one public export and one rendered gallery specimen for every component", async () => {
  const names = DS.componentCatalog.flatMap((group) =>
    group.components.map((component) => component.name),
  );
  assert.equal(names.length, 51);
  assert.equal(new Set(names).size, names.length);
  const { default: ComponentGallery } = await loadSource(
    new URL("../site/gallery/component-gallery.tsx", import.meta.url),
  );
  const html = render(ComponentGallery);
  for (const name of names) {
    assert.equal(typeof DS[name], "function", `${name} must be exported`);
    assert.equal(
      (html.match(new RegExp(`data-component="${name}"`, "g")) ?? []).length,
      1,
      `${name} gallery specimen`,
    );
  }
  assert.match(html, /Skip to components/);
});

test("package is standalone React ESM with declarations and CSS", async () => {
  const pkg = JSON.parse(
    await readFile(
      new URL("../dist-library/package.json", import.meta.url),
      "utf8",
    ),
  );
  const rootPackage = JSON.parse(
    await readFile(new URL("../package.json", import.meta.url), "utf8"),
  );
  assert.equal(pkg.version, rootPackage.version);
  assert.equal(pkg.license, "Apache-2.0");
  assert.equal(pkg.repository.url, "git+https://github.com/Loag/design-system.git");
  assert.equal(pkg.publishConfig.registry, "https://npm.pkg.github.com");
  assert.deepEqual(pkg.peerDependencies, { react: "^19.0.0" });
  for (const file of [
    "index.js",
    "styles.css",
    "types/index.d.ts",
    "types/components/forms.d.ts",
  ])
    await access(new URL(`../dist-library/${file}`, import.meta.url));
  const js = await readFile(
    new URL("../dist-library/index.js", import.meta.url),
    "utf8",
  );
  assert.doesNotMatch(js, /cloudflare|wrangler|vinext|next\/|site\/gallery/);
  const css = await readFile(
    new URL("../dist-library/styles.css", import.meta.url),
    "utf8",
  );
  assert.match(css, /prefers-reduced-motion/);
  assert.match(css, /forced-colors/);
});

test("theme scopes supply matching roles and approved defaults", () => {
  for (const theme of ["midnight", "daylight"]) {
    const html = render(DS.DesignSystemProvider, {
      theme,
      reducedMotion: true,
    });
    assert.ok(
      html.includes(`--color-canvas:${DS.themes[theme].colors.canvas}`),
    );
    assert.match(html, /--control-height:44px/);
    assert.match(html, /--radius-control:5px/);
    assert.match(html, /data-reduced-motion="true"/);
    for (const variable of Object.values(DS.colorVariables))
      assert.ok(html.includes(`${variable}:`), variable);
  }
});

test("buttons expose explicit submit, disabled, and loading semantics", () => {
  assert.match(render(DS.Button, { children: "Save" }), /type="button"/);
  assert.match(render(DS.Button, { type: "submit" }), /type="submit"/);
  assert.match(render(DS.Button, { disabled: true }), /disabled=""/);
  const html = render(DS.Button, { loading: true, loadingLabel: "Saving" });
  assert.match(html, /aria-disabled="true"/);
  assert.match(html, /aria-busy="true"/);
  assert.match(html, />Saving</);
  assert.match(
    render(DS.IconButton, { icon: "close", label: "Close details" }),
    /aria-label="Close details"/,
  );
  assert.match(render(DS.Icon, { name: "search" }), /aria-hidden="true"/);
  assert.match(
    render(DS.Link, { href: "/", target: "_blank" }),
    /rel="noopener noreferrer"/,
  );
});

for (const [name, extra] of [
  ["TextField", {}],
  ["Textarea", {}],
  ["Select", { options: [] }],
  ["NumberField", {}],
  ["DateField", {}],
  ["FileUpload", {}],
  ["SearchField", { value: "", onValueChange() {} }],
  ["Slider", { value: 50, onValueChange() {} }],
]) {
  test(`${name} retains label, error, help, external description, required, and disabled`, () => {
    const html = render(DS[name], {
      ...extra,
      id: "field",
      label: "Field",
      description: "Help",
      error: "Fix this",
      "aria-describedby": "external",
      required: true,
      disabled: true,
    });
    assert.match(html, /for="field"/);
    assert.match(html, /aria-invalid="true"/);
    assert.match(
      html,
      /aria-describedby="external field-description field-error"/,
    );
    assert.match(html, /id="field-error"/);
    assert.match(html, /disabled=""/);
    assert.match(html, /required=""/);
  });
}

test("generated field IDs are unique", () => {
  const html = renderToStaticMarkup(
    h(
      "div",
      null,
      h(DS.TextField, { label: "First" }),
      h(DS.TextField, { label: "Second" }),
    ),
  );
  const ids = [...html.matchAll(/<input[^>]*id="([^"]+)"/g)].map(
    (match) => match[1],
  );
  assert.equal(new Set(ids).size, 2);
  for (const id of ids) assert.ok(html.includes(`for="${id}"`));
});

test("selection controls and disclosures provide semantics", () => {
  assert.match(
    render(DS.Checkbox, { label: "Mixed", indeterminate: true }),
    /aria-checked="mixed"/,
  );
  assert.match(
    render(DS.Switch, {
      label: "Updates",
      checked: true,
      onCheckedChange() {},
    }),
    /role="switch" aria-checked="true"/,
  );
  assert.match(
    render(DS.RadioGroup, {
      label: "Visibility",
      options: [{ value: "team", label: "Team" }],
      name: "visibility",
    }),
    /<legend>Visibility<\/legend>/,
  );
  assert.match(
    render(DS.SegmentedControl, {
      label: "Period",
      options: [{ value: "week", label: "Week" }],
      value: "week",
      onValueChange() {},
    }),
    /type="radio"/,
  );
  assert.match(
    render(DS.Disclosure, { summary: "Details", children: "Content" }),
    /<details[^>]*><summary>Details<\/summary>/,
  );
  assert.match(
    render(DS.Collapsible, {
      title: "Details",
      open: false,
      onOpenChange() {},
      children: "Content",
    }),
    /aria-expanded="false"/,
  );
});

test("navigation identifies current location and bounds pagination", () => {
  assert.match(
    render(DS.Breadcrumbs, {
      items: [{ label: "Home", href: "/" }, { label: "Library" }],
    }),
    /aria-current="page"/,
  );
  assert.match(
    render(DS.Navigation, {
      label: "Main",
      items: [{ label: "Home", href: "/", current: true }],
    }),
    /aria-current="page"/,
  );
  const html = render(DS.Pagination, {
    page: 1,
    totalPages: 12,
    onPageChange() {},
  });
  assert.match(html, /disabled=""[^>]*>Previous/);
  assert.match(html, /aria-current="page"/);
  assert.match(html, /Page 12/);
});

test("feedback is announced while decorative loading is hidden", () => {
  assert.match(
    render(DS.Alert, { title: "Saved", tone: "success" }),
    /role="status"/,
  );
  assert.match(
    render(DS.Alert, { title: "Error", role: "alert" }),
    /role="alert"/,
  );
  assert.match(
    render(DS.Spinner, { label: "Loading projects" }),
    /Loading projects/,
  );
  assert.match(render(DS.Skeleton), /aria-hidden="true"/);
  assert.match(
    render(DS.Progress, { label: "Progress", value: 200, max: 100 }),
    /value="100"/,
  );
  assert.doesNotMatch(
    render(DS.Progress, { label: "Pending" }),
    /<progress[^>]*value=/,
  );
  assert.match(
    render(DS.EmptyState, { title: "No records", description: "Create one" }),
    /No records/,
  );
  assert.match(
    render(DS.Badge, { tone: "warning", children: "Pending" }),
    /Pending/,
  );
});

test("data displays preserve semantics, sorting, and empty rows", () => {
  const props = {
    caption: "Records",
    rowKey: (row) => row.id,
    columns: [
      {
        key: "count",
        header: "Count",
        cell: (row) => row.count,
        sortValue: (row) => row.count,
      },
    ],
    onSortChange() {},
    sort: { key: "count", direction: "ascending" },
  };
  const html = render(DS.Table, {
    ...props,
    rows: [
      { id: "a", count: 20 },
      { id: "b", count: 3 },
    ],
  });
  assert.match(html, /<caption>Records<\/caption>/);
  assert.match(html, /aria-sort="ascending"/);
  assert.ok(html.indexOf(">3</td>") < html.indexOf(">20</td>"));
  assert.match(render(DS.Table, { ...props, rows: [] }), /No records to show/);
  assert.match(
    render(DS.Avatar, { name: "Alex Morgan" }),
    /aria-label="Alex Morgan"/,
  );
  assert.match(render(DS.Avatar, { name: "Alex Morgan" }), />AM</);
  assert.match(
    render(DS.DescriptionList, {
      items: [{ term: "Owner", description: "Alex" }],
    }),
    /<dt>Owner<\/dt><dd>Alex<\/dd>/,
  );
  assert.match(
    render(DS.List, { label: "People", items: [{ id: "a", primary: "Alex" }] }),
    /<ul[^>]*aria-label="People"/,
  );
  assert.match(
    render(DS.Tag, {
      children: "Design",
      onRemove() {},
      removeLabel: "Remove Design",
    }),
    /aria-label="Remove Design"/,
  );
});

test("all layout primitives render without gallery CSS or app imports", () => {
  for (const name of [
    "Stack",
    "Inline",
    "Grid",
    "Container",
    "Card",
    "Text",
    "Heading",
    "VisuallyHidden",
  ])
    assert.match(render(DS[name], { children: "Content" }), /Content/);
  assert.match(render(DS.Heading, { level: 1, children: "Title" }), /<h1/);
  assert.match(render(DS.Separator), /<hr/);
});

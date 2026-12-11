import assert from "node:assert/strict";
import test, { afterEach, after } from "node:test";
import { Window } from "happy-dom";
import React, { act, useState } from "react";
const window = new Window({ url: "http://localhost/" });
for (const name of [
  "window",
  "document",
  "navigator",
  "HTMLElement",
  "HTMLInputElement",
  "HTMLSelectElement",
  "HTMLDialogElement",
  "Node",
  "Event",
  "MouseEvent",
  "KeyboardEvent",
  "FocusEvent",
  "PointerEvent",
  "MutationObserver",
])
  Object.defineProperty(globalThis, name, {
    configurable: true,
    value: name === "window" ? window : window[name],
  });
globalThis.IS_REACT_ACT_ENVIRONMENT = true;
const { createRoot } = await import("react-dom/client");
const DS = await import("../dist-library/index.js");
const h = React.createElement;
const mounted = [];
function mount(Component, props = {}) {
  const container = document.createElement("div");
  document.body.append(container);
  const root = createRoot(container);
  act(() => root.render(h(Component, props)));
  const wrapper = {
    container,
    root,
    rerender: (next) => act(() => root.render(h(Component, next))),
  };
  mounted.push(wrapper);
  return wrapper;
}
function click(node) {
  assert.ok(node, "click target exists");
  act(() => node.click());
}
function key(node, value, options = {}) {
  act(() =>
    node.dispatchEvent(
      new window.KeyboardEvent("keydown", {
        key: value,
        bubbles: true,
        cancelable: true,
        ...options,
      }),
    ),
  );
}
function focus(node) {
  act(() => node.focus());
}
function input(node, value) {
  act(() => {
    const proto =
      node.tagName === "TEXTAREA"
        ? window.HTMLTextAreaElement.prototype
        : window.HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, "value").set.call(node, value);
    node.dispatchEvent(new window.Event("input", { bubbles: true }));
  });
}
function controlled(
  Component,
  initial,
  prop = "value",
  change = "onValueChange",
  extra = {},
) {
  return function Harness() {
    const [value, setValue] = useState(initial);
    return h(Component, { ...extra, [prop]: value, [change]: setValue });
  };
}
afterEach(() => {
  for (const { root, container } of mounted.splice(0)) {
    act(() => root.unmount());
    container.remove();
  }
});
after(() => window.happyDOM.abort());

test("button default does not submit and loading/disabled block duplicate actions", () => {
  let clicks = 0,
    submits = 0;
  const { container, rerender } = mount(DS.Button, {
    children: "Save",
    onClick: () => clicks++,
  });
  const button = container.querySelector("button");
  assert.equal(button.type, "button");
  click(button);
  assert.equal(clicks, 1);
  rerender({ loading: true, onClick: () => clicks++ });
  click(button);
  assert.equal(clicks, 1);
  rerender({ disabled: true, onClick: () => clicks++ });
  click(button);
  assert.equal(clicks, 1);
  const form = mount(() =>
    h(
      "form",
      {
        onSubmit: (e) => {
          e.preventDefault();
          submits++;
        },
      },
      h(DS.Button, { type: "submit" }, "Submit"),
    ),
  ).container;
  click(form.querySelector("button"));
  assert.equal(submits, 1);
});

test("text fields expose refs and native constraints", () => {
  const ref = React.createRef();
  const { container } = mount(DS.TextField, {
    label: "Email",
    type: "email",
    required: true,
    ref,
  });
  assert.equal(ref.current, container.querySelector("input"));
  assert.equal(ref.current.checkValidity(), false);
  input(ref.current, "a@example.com");
  assert.equal(ref.current.checkValidity(), true);
});

test("checkbox native mixed state and controlled changes", () => {
  const { container } = mount(
    controlled(DS.Checkbox, false, "checked", "onChange", {
      label: "Updates",
      onChange: undefined,
    }),
  );
  // Exercise native mixed state independently from application state mapping.
  const mixed = mount(DS.Checkbox, {
    label: "Mixed",
    indeterminate: true,
  }).container.querySelector("input");
  assert.equal(mixed.indeterminate, true);
  let selected = false;
  const simple = mount(DS.Checkbox, {
    label: "Accept",
    onChange: (e) => (selected = e.target.checked),
  });
  click(simple.container.querySelector("input"));
  assert.equal(selected, true);
  assert.ok(container.querySelector("input"));
});

test("switch toggles, submits named value, and respects disabled", () => {
  const { container } = mount(
    controlled(DS.Switch, false, "checked", "onCheckedChange", {
      label: "Updates",
      name: "updates",
    }),
  );
  const button = container.querySelector("button");
  assert.equal(button.getAttribute("aria-checked"), "false");
  assert.equal(container.querySelector("input").disabled, true);
  click(button);
  assert.equal(button.getAttribute("aria-checked"), "true");
  assert.equal(container.querySelector("input").disabled, false);
  let changed = false;
  const disabled = mount(DS.Switch, {
    label: "Locked",
    checked: false,
    disabled: true,
    onCheckedChange: () => (changed = true),
  });
  click(disabled.container.querySelector("button"));
  assert.equal(changed, false);
});

test("radio groups and segmented controls update native form choices", () => {
  for (const Component of [DS.RadioGroup, DS.SegmentedControl]) {
    const { container } = mount(
      controlled(Component, "a", "value", "onValueChange", {
        label: "Options",
        name: "choice",
        options: [
          { value: "a", label: "A" },
          { value: "b", label: "B" },
          { value: "c", label: "C", disabled: true },
        ],
      }),
    );
    const inputs = container.querySelectorAll("input");
    click(inputs[1]);
    assert.equal(inputs[1].checked, true);
    assert.equal(inputs[0].checked, false);
    click(inputs[2]);
    assert.equal(inputs[2].checked, false);
  }
});

test("search clear restores focus and controlled empty value", () => {
  const { container } = mount(
    controlled(DS.SearchField, "Arcade", "value", "onValueChange", {
      label: "Search",
    }),
  );
  click(container.querySelector("button"));
  assert.equal(container.querySelector("input").value, "");
  assert.equal(document.activeElement, container.querySelector("input"));
  assert.equal(container.querySelector("button"), null);
});

test("textarea, select, numeric/date/file and slider preserve native input behavior", () => {
  const textarea = mount(DS.Textarea, {
    label: "Notes",
    maxLength: 12,
  }).container.querySelector("textarea");
  assert.equal(textarea.maxLength, 12);
  input(textarea, "Draft");
  assert.equal(textarea.value, "Draft");
  const select = mount(DS.Select, {
    label: "Team",
    options: [
      { value: "a", label: "A" },
      { value: "b", label: "B", disabled: true },
    ],
    defaultValue: "a",
  }).container.querySelector("select");
  assert.equal(select.value, "a");
  assert.equal(select.options[1].disabled, true);
  for (const [Component, type] of [
    [DS.NumberField, "number"],
    [DS.DateField, "date"],
    [DS.FileUpload, "file"],
  ])
    assert.equal(
      mount(Component, { label: type }).container.querySelector("input").type,
      type,
    );
  const { container } = mount(
    controlled(DS.Slider, 20, "value", "onValueChange", {
      label: "Volume",
      min: 0,
      max: 100,
      step: 5,
    }),
  );
  input(container.querySelector("input"), "35");
  assert.equal(container.querySelector("input").value, "35");
  assert.match(container.textContent, /35/);
});

test("combobox filters, skips disabled, commits, cancels and rejects uncommitted text", () => {
  const options = [
    { value: "a", label: "Alpha" },
    { value: "b", label: "Beta", disabled: true },
    { value: "g", label: "Gamma" },
  ];
  const { container } = mount(
    controlled(DS.Combobox, "a", "value", "onValueChange", {
      label: "Team",
      name: "team",
      options,
      required: true,
    }),
  );
  const textbox = container.querySelector('[role="combobox"]');
  focus(textbox);
  key(textbox, "ArrowDown");
  key(textbox, "ArrowDown");
  key(textbox, "Enter");
  assert.equal(textbox.value, "Gamma");
  assert.equal(container.querySelector('input[type="hidden"]').value, "g");
  assert.equal(textbox.getAttribute("aria-expanded"), "false");
  input(textbox, "Al");
  assert.equal(container.querySelectorAll('[role="option"]').length, 1);
  assert.equal(textbox.checkValidity(), false);
  key(textbox, "ArrowDown");
  key(textbox, "Enter");
  assert.equal(textbox.value, "Alpha");
  assert.equal(textbox.checkValidity(), true);
  input(textbox, "unknown");
  assert.match(container.textContent, /No matching options/);
  key(textbox, "Escape");
  assert.equal(textbox.value, "Alpha");
  input(textbox, "");
  assert.equal(container.querySelector('input[type="hidden"]').value, "");
  assert.equal(textbox.checkValidity(), false);
});

test("tabs arrow, Home, End and activation skip disabled tabs", () => {
  const { container } = mount(
    controlled(DS.Tabs, "a", "value", "onValueChange", {
      label: "Views",
      items: [
        { value: "a", label: "A", content: "First" },
        { value: "b", label: "B", content: "Disabled", disabled: true },
        { value: "c", label: "C", content: "Last" },
      ],
    }),
  );
  const tabs = container.querySelectorAll('[role="tab"]');
  focus(tabs[0]);
  key(tabs[0], "ArrowRight");
  assert.equal(document.activeElement, tabs[2]);
  assert.equal(tabs[2].getAttribute("aria-selected"), "true");
  assert.equal(
    container.querySelectorAll('[role="tabpanel"]')[2].hidden,
    false,
  );
  key(tabs[2], "Home");
  assert.equal(document.activeElement, tabs[0]);
  key(tabs[0], "End");
  assert.equal(document.activeElement, tabs[2]);
});

test("accordion single/multiple expansion and focus navigation", () => {
  const items = [
    { id: "a", title: "A", content: "First" },
    { id: "b", title: "B", content: "Second" },
    { id: "c", title: "C", content: "Disabled", disabled: true },
  ];
  const { container } = mount(
    controlled(DS.Accordion, [], "value", "onValueChange", {
      label: "Questions",
      items,
    }),
  );
  const buttons = container.querySelectorAll("button");
  click(buttons[0]);
  assert.equal(buttons[0].getAttribute("aria-expanded"), "true");
  click(buttons[1]);
  assert.equal(buttons[0].getAttribute("aria-expanded"), "false");
  focus(buttons[1]);
  key(buttons[1], "ArrowDown");
  assert.equal(document.activeElement, buttons[0]);
  const multi = mount(
    controlled(DS.Accordion, [], "value", "onValueChange", {
      label: "More",
      items,
      multiple: true,
    }),
  ).container;
  click(multi.querySelectorAll("button")[0]);
  click(multi.querySelectorAll("button")[1]);
  assert.equal(multi.querySelectorAll('[aria-expanded="true"]').length, 2);
});

test("collapsible and native disclosure reveal content", () => {
  const { container } = mount(
    controlled(DS.Collapsible, false, "open", "onOpenChange", {
      title: "Details",
      children: "Content",
    }),
  );
  click(container.querySelector("button"));
  assert.equal(
    container.querySelector("button").getAttribute("aria-expanded"),
    "true",
  );
  assert.equal(container.querySelector("button + div").hidden, false);
  const details = mount(DS.Disclosure, {
    summary: "More",
    children: "Body",
  }).container.querySelector("details");
  click(details.querySelector("summary"));
  assert.equal(details.open, true);
});

test("pagination stays in bounds and sends selected page", () => {
  const { container } = mount(
    controlled(DS.Pagination, 1, "page", "onPageChange", { totalPages: 12 }),
  );
  let buttons = container.querySelectorAll("button");
  assert.equal(buttons[0].disabled, true);
  click(buttons[buttons.length - 1]);
  assert.match(
    container.querySelector('[aria-current="page"]').textContent,
    /2/,
  );
  click(container.querySelector('[aria-label="Page 12"]'));
  buttons = container.querySelectorAll("button");
  assert.equal(buttons[buttons.length - 1].disabled, true);
});

test("dropdown supports open, arrows, disabled skipping, typeahead, selection and Escape", () => {
  let action = "";
  const { container } = mount(DS.DropdownMenu, {
    label: "Actions",
    items: [
      { id: "a", label: "Alpha", onSelect: () => (action = "a") },
      {
        id: "b",
        label: "Beta",
        disabled: true,
        onSelect: () => (action = "b"),
      },
      { id: "g", label: "Gamma", onSelect: () => (action = "g") },
    ],
  });
  const trigger = container.querySelector("button");
  key(trigger, "ArrowDown");
  const items = container.querySelectorAll('[role="menuitem"]');
  assert.equal(document.activeElement, items[0]);
  key(items[0], "ArrowDown");
  assert.equal(document.activeElement, items[2]);
  key(items[2], "a");
  assert.equal(document.activeElement, items[0]);
  click(items[0]);
  assert.equal(action, "a");
  assert.equal(document.activeElement, trigger);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  click(trigger);
  key(items[0], "Escape");
  assert.equal(document.activeElement, trigger);
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
});

test("popover moves focus, closes with Escape/outside, restores its opener", () => {
  const { container } = mount(
    controlled(DS.Popover, false, "open", "onOpenChange", {
      label: "Open",
      title: "Details",
      children: "Content",
    }),
  );
  const trigger = container.querySelector("button");
  click(trigger);
  const panel = container.querySelector('[role="dialog"]');
  assert.equal(document.activeElement, panel);
  key(panel, "Escape");
  assert.equal(panel.hidden, true);
  assert.equal(document.activeElement, trigger);
  click(trigger);
  act(() =>
    document.body.dispatchEvent(
      new window.PointerEvent("pointerdown", { bubbles: true }),
    ),
  );
  assert.equal(panel.hidden, true);
});

test("tooltip responds to focus and Escape without leaving stale visibility", () => {
  const { container } = mount(DS.Tooltip, {
    content: "Extra context",
    children: "Hint",
  });
  const anchor = container.querySelector('[tabindex="0"]');
  focus(anchor);
  assert.equal(container.querySelector('[role="tooltip"]').hidden, false);
  key(anchor, "Escape");
  assert.equal(container.querySelector('[role="tooltip"]').hidden, true);
});

for (const name of ["Dialog", "Drawer"])
  test(`${name} native modal lifecycle, Escape and focus restoration`, () => {
    // happy-dom implements dialog methods; focus containment itself is browser-owned.
    function Example() {
      const [open, setOpen] = useState(false);
      return h(
        "div",
        null,
        h("button", { onClick: () => setOpen(true) }, "Open"),
        h(DS[name], {
          open,
          onOpenChange: setOpen,
          title: "Edit",
          description: "Update your details",
          children: h(DS.TextField, { label: "Name" }),
        }),
      );
    }
    const { container } = mount(Example);
    const opener = container.querySelector("button");
    focus(opener);
    click(opener);
    const dialog = container.querySelector("dialog");
    assert.equal(dialog.open, true);
    assert.equal(
      document.activeElement,
      dialog.querySelector("[data-dialog-title]"),
    );
    act(() =>
      dialog.dispatchEvent(new window.Event("cancel", { cancelable: true })),
    );
    assert.equal(dialog.open, false);
    assert.equal(document.activeElement, opener);
  });

test("alerts and tags invoke dismissal once", () => {
  let alerts = 0,
    tags = 0;
  click(
    mount(DS.Alert, {
      title: "Saved",
      onDismiss: () => alerts++,
    }).container.querySelector("button"),
  );
  click(
    mount(DS.Tag, {
      children: "Design",
      removeLabel: "Remove Design",
      onRemove: () => tags++,
    }).container.querySelector("button"),
  );
  assert.equal(alerts, 1);
  assert.equal(tags, 1);
});

test("avatar falls back after an image error", () => {
  const { container } = mount(DS.Avatar, {
    name: "Alex Morgan",
    src: "/missing.jpg",
  });
  act(() =>
    container.querySelector("img").dispatchEvent(new window.Event("error")),
  );
  assert.equal(container.querySelector("img"), null);
  assert.match(container.textContent, /AM/);
});

test("table sorting changes numeric row order and sort announcement", () => {
  const { container } = mount(
    controlled(
      DS.Table,
      { key: "count", direction: "ascending" },
      "sort",
      "onSortChange",
      {
        caption: "Records",
        rows: [
          { id: "a", count: 20 },
          { id: "b", count: 3 },
        ],
        rowKey: (row) => row.id,
        columns: [
          {
            key: "count",
            header: "Count",
            cell: (row) => row.count,
            sortValue: (row) => row.count,
          },
        ],
      },
    ),
  );
  assert.equal(container.querySelector("tbody td").textContent, "3");
  click(container.querySelector("th button"));
  assert.equal(container.querySelector("tbody td").textContent, "20");
  assert.equal(
    container.querySelector("th").getAttribute("aria-sort"),
    "descending",
  );
});

test("toast notifications can be dismissed and timers clean up on unmount", async () => {
  function Example() {
    const { notify } = DS.useToast();
    return h(
      "button",
      { onClick: () => notify({ title: "Saved", duration: 25 }) },
      "Notify",
    );
  }
  const { container } = mount(() => h(DS.ToastProvider, null, h(Example)));
  click(container.querySelector("button"));
  assert.match(container.textContent, /Saved/);
  await act(() => new Promise((resolve) => setTimeout(resolve, 50)));
  assert.doesNotMatch(container.textContent, /Saved/);
  click(container.querySelector("button"));
  click(container.querySelector('[aria-label="Dismiss notification"]'));
  assert.doesNotMatch(container.textContent, /Saved/);
});

test("controlled select and file inputs deliver native change data", () => {
  let selected, files;
  const select = mount(DS.Select, {
    label: "Team",
    options: [
      { value: "a", label: "A" },
      { value: "b", label: "B" },
    ],
    onChange: (event) => (selected = event.target.value),
  }).container.querySelector("select");
  act(() => {
    select.value = "b";
    select.dispatchEvent(new window.Event("change", { bubbles: true }));
  });
  assert.equal(selected, "b");
  const upload = mount(DS.FileUpload, {
    label: "Files",
    multiple: true,
    onChange: (event) => (files = event.target.files),
  }).container.querySelector("input");
  const transfer = new window.DataTransfer();
  transfer.items.add(
    new window.File(["notes"], "notes.txt", { type: "text/plain" }),
  );
  act(() => {
    upload.files = transfer.files;
    upload.dispatchEvent(new window.Event("change", { bubbles: true }));
  });
  assert.equal(files[0].name, "notes.txt");
});

test("form values include only enabled named switch and radio selections", () => {
  const form = mount(() =>
    h(
      "form",
      null,
      h(DS.Switch, {
        label: "Enabled",
        checked: true,
        name: "enabled",
        onCheckedChange() {},
      }),
      h(DS.Switch, {
        label: "Off",
        checked: false,
        name: "off",
        onCheckedChange() {},
      }),
      h(DS.Switch, {
        label: "Locked",
        checked: true,
        name: "locked",
        disabled: true,
        onCheckedChange() {},
      }),
      h(DS.RadioGroup, {
        label: "Visibility",
        name: "visibility",
        defaultValue: "team",
        options: [
          { value: "team", label: "Team" },
          { value: "all", label: "All" },
        ],
      }),
    ),
  ).container.querySelector("form");
  const data = new window.FormData(form);
  assert.equal(data.get("enabled"), "on");
  assert.equal(data.has("off"), false);
  assert.equal(data.has("locked"), false);
  assert.equal(data.get("visibility"), "team");
});

test("combobox blur restores committed value and never selects a disabled option", () => {
  const { container } = mount(
    controlled(DS.Combobox, "a", "value", "onValueChange", {
      label: "Team",
      options: [
        { value: "a", label: "Alpha" },
        { value: "b", label: "Beta", disabled: true },
      ],
    }),
  );
  const textbox = container.querySelector('[role="combobox"]');
  focus(textbox);
  input(textbox, "Be");
  click(container.querySelector('[role="option"]'));
  assert.equal(container.querySelector('input[type="hidden"]').value, "a");
  const outside = document.createElement("button");
  document.body.append(outside);
  focus(outside);
  assert.equal(textbox.value, "Alpha");
  assert.equal(textbox.getAttribute("aria-expanded"), "false");
  outside.remove();
});

test("vertical tabs respond to vertical arrows and wrap", () => {
  const { container } = mount(
    controlled(DS.Tabs, "a", "value", "onValueChange", {
      label: "Views",
      orientation: "vertical",
      items: [
        { value: "a", label: "A", content: "A" },
        { value: "b", label: "B", content: "B" },
      ],
    }),
  );
  const tabs = container.querySelectorAll('[role="tab"]');
  focus(tabs[0]);
  key(tabs[0], "ArrowUp");
  assert.equal(document.activeElement, tabs[1]);
  key(tabs[1], "ArrowDown");
  assert.equal(document.activeElement, tabs[0]);
});

test("dropdown outside and Tab dismissal do not trap focus", () => {
  const { container } = mount(DS.DropdownMenu, {
    label: "Actions",
    items: [{ id: "a", label: "Alpha", onSelect() {} }],
  });
  const trigger = container.querySelector("button");
  click(trigger);
  key(container.querySelector('[role="menuitem"]'), "Tab");
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
  click(trigger);
  act(() =>
    document.body.dispatchEvent(
      new window.PointerEvent("pointerdown", { bubbles: true }),
    ),
  );
  assert.equal(trigger.getAttribute("aria-expanded"), "false");
});

test("dialog remains open through StrictMode initialization and respects initial focus", () => {
  const ref = React.createRef();
  let changes = 0;
  const { container } = mount(() =>
    h(
      React.StrictMode,
      null,
      h(
        DS.Dialog,
        {
          open: true,
          onOpenChange: () => changes++,
          title: "Edit",
          initialFocusRef: ref,
        },
        h(DS.TextField, { label: "Name", ref }),
      ),
    ),
  );
  assert.equal(container.querySelector("dialog").open, true);
  assert.equal(document.activeElement, ref.current);
  assert.equal(changes, 0);
});

test("dialog backdrop dismissal is opt-in", () => {
  for (const enabled of [false, true]) {
    let closed = false;
    const { container } = mount(DS.Dialog, {
      open: true,
      onOpenChange: (value) => (closed = !value),
      title: "Edit",
      closeOnOutsideClick: enabled,
      children: "Body",
    });
    const dialog = container.querySelector("dialog");
    act(() =>
      dialog.dispatchEvent(
        new window.PointerEvent("pointerdown", { bubbles: true }),
      ),
    );
    click(dialog);
    assert.equal(closed, enabled);
  }
});

test("toast timing pauses on hover and focus, persistent notices require dismissal", async () => {
  function Example() {
    const { notify } = DS.useToast();
    return h(
      "div",
      null,
      h(
        "button",
        { onClick: () => notify({ title: "Timed", duration: 80 }) },
        "Timed",
      ),
      h(
        "button",
        { onClick: () => notify({ title: "Persistent", duration: 0 }) },
        "Persistent",
      ),
    );
  }
  const { container } = mount(() => h(DS.ToastProvider, null, h(Example)));
  click(container.querySelector("button"));
  let toast = container.querySelector('[role="status"]');
  act(() =>
    toast.parentElement.dispatchEvent(
      new window.PointerEvent("pointerover", { bubbles: true }),
    ),
  );
  await act(() => new Promise((resolve) => setTimeout(resolve, 120)));
  assert.ok(container.querySelector('[role="status"]'));
  focus(toast.querySelector("button"));
  act(() =>
    toast.parentElement.dispatchEvent(
      new window.PointerEvent("pointerout", { bubbles: true }),
    ),
  );
  await act(() => new Promise((resolve) => setTimeout(resolve, 120)));
  assert.ok(container.querySelector('[role="status"]'));
  focus(container.querySelector("button"));
  await act(() => new Promise((resolve) => setTimeout(resolve, 120)));
  assert.equal(container.querySelector('[role="status"]'), null);
  click(container.querySelectorAll("button")[1]);
  await act(() => new Promise((resolve) => setTimeout(resolve, 120)));
  toast = container.querySelector('[role="status"]');
  assert.ok(toast);
  click(toast.querySelector("button"));
  assert.equal(container.querySelector('[role="status"]'), null);
});

test("complete gallery mounts, switches themes, filters components and opens foundation studies", async () => {
  const { loadSource } = await import("./load-source.mjs");
  const { default: ComponentGallery } = await loadSource(
    new URL("../site/gallery/component-gallery.tsx", import.meta.url),
  );
  const { container } = mount(ComponentGallery);
  assert.equal(container.querySelectorAll("[data-component]").length, 51);
  const light = container.querySelector('input[value="daylight"]');
  click(light);
  assert.equal(
    container.querySelector(".library-shell").dataset.theme,
    "daylight",
  );
  const search = container.querySelector(
    '.library-toolbar input[type="search"]',
  );
  input(search, "Combobox");
  assert.equal(container.querySelectorAll("[data-component]").length, 1);
  assert.equal(
    container.querySelector("[data-component]").dataset.component,
    "Combobox",
  );
  input(search, "nothing-matches");
  assert.match(container.textContent, /No matching components/);
  input(search, "");
  assert.equal(container.querySelectorAll("[data-component]").length, 51);
  click(
    [...container.querySelectorAll("button")].find(
      (button) => button.textContent === "Foundation studies",
    ),
  );
  assert.ok(container.querySelector(".workbench"));
  click(container.querySelector(".library-return button"));
  assert.equal(container.querySelectorAll("[data-component]").length, 51);
});

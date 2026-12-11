import { useState } from "react";
import { DesignSystemProvider } from "../../design-system/components";
import { componentCatalog } from "../../design-system/catalog";
import type { ThemeId } from "../../design-system/colors";
import { componentDocs, packageExample } from "./content";
import Quickstart from "./examples/quickstart";
import quickstartSource from "./examples/quickstart.tsx?raw";

export const docsPages = [
  { path: "", title: "Getting started" },
  { path: "components", title: "Components" },
  ...componentDocs.map(({ slug, name }) => ({
    path: `components/${slug}`,
    title: name,
  })),
  { path: "gallery", title: "Component gallery" },
];

function CodeBlock({ code, label }: { code: string; label: string }) {
  const [status, setStatus] = useState("");

  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      setStatus("Copied");
    } catch {
      setStatus("Select the code to copy it");
    }
  }

  return (
    <div className="docs-code">
      <div className="docs-code-header">
        <span>{label}</span>
        <div>
          <span role="status">{status}</span>
          <button type="button" aria-label={`Copy ${label}`} onClick={copy}>Copy</button>
        </div>
      </div>
      <pre tabIndex={0}><code>{code}</code></pre>
    </div>
  );
}

function ComponentIndex({ root }: { root: string }) {
  const [search, setSearch] = useState("");
  const query = search.trim().toLowerCase();
  const groups = componentCatalog.map((group) => ({
    ...group,
    components: group.components.filter(({ name, description }) =>
      `${name} ${description} ${group.label}`.toLowerCase().includes(query),
    ),
  })).filter(({ components }) => components.length > 0);

  return (
    <>
      <p className="docs-lead">Browse the component inventory. Open a usage guide or jump to the component’s gallery example.</p>
      <label className="docs-search">
        Search components
        <input type="search" value={search} onChange={(event) => setSearch(event.target.value)}
          placeholder="Try button, form, or navigation" />
      </label>
      {groups.length === 0 && <p role="status">No matching components.</p>}
      {groups.map((group) => (
        <section key={group.label} className="docs-section">
          <h2>{group.label}</h2>
          <div className="docs-component-grid">
            {group.components.map(({ name, description }) => {
              const doc = componentDocs.find((component) => component.name === name);
              return (
                <a key={name} className="docs-component-card"
                  href={doc ? `${root}components/${doc.slug}/` : `${root}gallery/#component-${name}`}>
                  <strong>{name}</strong>
                  <span>{description}</span>
                  <small>{doc ? "Usage guide" : "Gallery example"} ↗</small>
                </a>
              );
            })}
          </div>
        </section>
      ))}
    </>
  );
}

function QuickstartGuide({ root }: { root: string }) {
  return (
    <>
      <p className="docs-lead">Add Design System to a React 19 app, load the stylesheet, and render your first components.</p>
      <div className="docs-requirements">
        <strong>Requirements</strong>
        <span>React 19 · ESM · GitHub token with <code>read:packages</code></span>
      </div>
      <section id="install" className="docs-section">
        <h2>Install from GitHub Packages</h2>
        <p><code>@loag/design-system</code> is published to GitHub Packages. Add an <code>.npmrc</code> file to your app’s root so npm fetches the <code>@loag</code> scope from GitHub.</p>
        <CodeBlock label=".npmrc" code={"@loag:registry=https://npm.pkg.github.com\n//npm.pkg.github.com/:_authToken=${NODE_AUTH_TOKEN}"} />
        <p>GitHub Packages requires authentication to install, even for public packages. Create a personal access token (classic) with the <code>read:packages</code> scope, expose it as <code>NODE_AUTH_TOKEN</code>, and install the package.</p>
        <CodeBlock label="React application" code={"export NODE_AUTH_TOKEN=<your-token>\nnpm install @loag/design-system"} />
        <p>Keep the token out of version control. In CI, set <code>NODE_AUTH_TOKEN</code> from a secret.</p>
      </section>
      <section id="setup" className="docs-section">
        <h2>Load the styles and render a component</h2>
        <p>Import the stylesheet once from your app entry point. Wrap the UI in <code>DesignSystemProvider</code> to supply theme tokens.</p>
        <CodeBlock label="main.tsx" code={'import "@loag/design-system/styles.css";'} />
        <div className="docs-preview"><Quickstart /></div>
        <CodeBlock label="App.tsx" code={packageExample(quickstartSource)} />
        <p>Use <code>theme="midnight"</code> or <code>theme="daylight"</code>. The provider defaults to Midnight.</p>
      </section>
      <section id="nextjs" className="docs-section">
        <h2>Use the Next.js App Router</h2>
        <p>Import the stylesheet from the root layout. Put event handlers and state in a client component.</p>
        <CodeBlock label="app/layout.tsx" code={`import type { ReactNode } from "react";
import "@loag/design-system/styles.css";

export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}`} />
        <a className="docs-text-link" href={`${root}components/`}>Browse components →</a>
      </section>
    </>
  );
}

export default function DocsSite({ path }: { path: string }) {
  const [theme, setTheme] = useState<ThemeId>("daylight");
  const component = componentDocs.find(({ slug }) => path === `components/${slug}`);
  const root = "../".repeat(path.split("/").filter(Boolean).length) || "./";
  const title = docsPages.find((page) => page.path === path)?.title ?? "Getting started";
  const pageLinks = component
    ? [["example", "Example"], ["props", "Key props"], ["behavior", "Behavior"]]
    : path === "" ? [["install", "Install"], ["setup", "Set up"], ["nextjs", "Next.js App Router"]] : [];

  function navLink(target: string, label: string) {
    return (
      <a href={target ? `${root}${target}/` : root}
        aria-current={path === target ? "page" : undefined}>
        {label}
      </a>
    );
  }

  return (
    <DesignSystemProvider theme={theme} className="docs-site">
      <a className="docs-skip" href="#main">Skip to content</a>
      <header className="docs-header">
        <div className="docs-header-inner">
          <a className="docs-brand" href={root}><span aria-hidden="true">✳</span> Design System</a>
          <nav aria-label="Primary">
            {navLink("components", "Components")}
            {navLink("gallery", "Gallery")}
          </nav>
          <button className="docs-theme" type="button"
            onClick={() => setTheme(theme === "daylight" ? "midnight" : "daylight")}>
            {theme === "daylight" ? "Midnight" : "Daylight"}
          </button>
        </div>
      </header>
      <div className="docs-layout">
        <nav className="docs-sidebar" aria-label="Documentation">
          {navLink("", "Getting started")}
          {navLink("components", "Component index")}
          <ul>
            {componentDocs.map(({ slug, name }) => (
              <li key={slug}>{navLink(`components/${slug}`, name)}</li>
            ))}
          </ul>
        </nav>
        <main className="docs-main" id="main" tabIndex={-1}>
          {component && <p className="docs-category">{component.category}</p>}
          <h1>{title}</h1>
          {component ? (
            <>
              <p className="docs-lead">{component.description}</p>
              <section className="docs-section" id="example">
                <h2>Example</h2>
                <div className="docs-preview"><component.Example /></div>
                <CodeBlock label={`${component.name}Example.tsx`} code={packageExample(component.source)} />
              </section>
              <section className="docs-section" id="props">
                <h2>Key props</h2>
                <dl className="docs-props">
                  {component.props.map(([name, description]) => (
                    <div key={name}><dt><code>{name}</code></dt><dd>{description}</dd></div>
                  ))}
                </dl>
              </section>
              <section className="docs-section" id="behavior">
                <h2>Behavior</h2>
                <ul className="docs-notes">
                  {component.notes.map((note) => <li key={note}>{note}</li>)}
                </ul>
              </section>
            </>
          ) : path === "components" ? <ComponentIndex root={root} /> : <QuickstartGuide root={root} />}
        </main>
        {pageLinks.length > 0 && (
          <nav className="docs-toc" aria-label="On this page">
            <strong>On this page</strong>
            {pageLinks.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
          </nav>
        )}
      </div>
    </DesignSystemProvider>
  );
}

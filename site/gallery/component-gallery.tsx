"use client";
import { useState, useRef, useEffect, type ReactNode } from "react";
import * as DS from "../../design-system/components";
import type { ThemeId } from "../../design-system/colors";
import FoundationWorkbench from "./foundation-workbench";
import { componentCatalog } from "../../design-system/catalog";

function Specimen({
  name,
  children,
  description,
}: {
  name: string;
  children: ReactNode;
  description?: string;
}) {
  return (
    <section
      id={`component-${name}`}
      data-component={name}
      className="library-specimen"
    >
      <div className="library-specimen-heading">
        <DS.Heading level={3}>{name}</DS.Heading>
        {description && (
          <DS.Text size="small" muted>
            {description}
          </DS.Text>
        )}
      </div>
      <div className="library-specimen-body">{children}</div>
    </section>
  );
}
function ToastExample() {
  const { notify } = DS.useToast();
  return (
    <DS.Inline>
      <DS.Button
        onClick={() =>
          notify({
            title: "Changes saved",
            description: "Your preferences are up to date.",
            tone: "success",
          })
        }
      >
        Show notification
      </DS.Button>
      <DS.Button
        variant="secondary"
        onClick={() =>
          notify({
            title: "Connection interrupted",
            description: "Reconnect and try again.",
            tone: "warning",
            duration: 0,
          })
        }
      >
        Persistent notification
      </DS.Button>
    </DS.Inline>
  );
}
function GalleryContent({
  theme,
  onThemeChange,
  onFoundations,
}: {
  theme: ThemeId;
  onThemeChange: (theme: ThemeId) => void;
  onFoundations: () => void;
}) {
  const [query, setQuery] = useState("");
  const [message, setMessage] = useState("Ready to try the controls.");
  const [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const [checked, setChecked] = useState(true);
  const [switchOn, setSwitchOn] = useState(true);
  const [radio, setRadio] = useState("team");
  const [range, setRange] = useState(60);
  const [search, setSearch] = useState("");
  const [combo, setCombo] = useState("design");
  const [tab, setTab] = useState("overview");
  const [segment, setSegment] = useState("week");
  const [page, setPage] = useState(1);
  const [accordion, setAccordion] = useState<string[]>(["one"]);
  const [expanded, setExpanded] = useState(false);
  const [dialog, setDialog] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [popover, setPopover] = useState(false);
  const [alert, setAlert] = useState(true);
  const [tags, setTags] = useState(["Design", "Engineering"]);
  const [sort, setSort] = useState<{
    key: string;
    direction: "ascending" | "descending";
  }>({ key: "name", direction: "ascending" });
  const [email, setEmail] = useState("");
  const [formError, setFormError] = useState("");
  const [reducedMotion, setReducedMotion] = useState(false);
  const options = [
    { value: "personal", label: "Only me" },
    { value: "team", label: "Team" },
    { value: "everyone", label: "Everyone" },
    { value: "archived", label: "Archived", disabled: true },
  ];
  const teams = [
    { value: "design", label: "Design" },
    { value: "engineering", label: "Engineering" },
    { value: "research", label: "Research" },
    { value: "operations", label: "Operations", disabled: true },
  ];
  const rows = [
    {
      id: "1",
      name: "Interface foundations",
      owner: "Alex Morgan",
      status: "Ready",
      count: 24,
    },
    {
      id: "2",
      name: "Component library",
      owner: "Sam Rivera",
      status: "In review",
      count: 48,
    },
    {
      id: "3",
      name: "Usage guidelines",
      owner: "Jules Park",
      status: "Draft",
      count: 12,
    },
  ];
  const examples: Record<string, ReactNode> = {
    DesignSystemProvider: (
      <DS.Grid minWidth={200}>
        {(["midnight", "daylight"] as const).map((mode) => (
          <DS.DesignSystemProvider
            key={mode}
            theme={mode}
            className="library-theme-sample"
          >
            <DS.Stack gap={12}>
              <DS.Text>{mode === "midnight" ? "Midnight" : "Daylight"}</DS.Text>
              <DS.Button
                onClick={() => setMessage(`${mode} theme action activated.`)}
              >
                Save details
              </DS.Button>
            </DS.Stack>
          </DS.DesignSystemProvider>
        ))}
      </DS.Grid>
    ),
    Button: (
      <DS.Stack gap={16}>
        <DS.Inline>
          {(["primary", "secondary", "neutral", "danger", "text"] as const).map(
            (variant) => (
              <DS.Button
                key={variant}
                variant={variant}
                onClick={() => setMessage(`${variant} action activated.`)}
              >
                {variant[0].toUpperCase() + variant.slice(1)}
              </DS.Button>
            ),
          )}
          <DS.Button disabled>Unavailable</DS.Button>
        </DS.Inline>
        <DS.Inline>
          <DS.Button
            loading={busy}
            loadingLabel="Saving…"
            onClick={() => {
              setBusy(true);
              timer.current = setTimeout(() => {
                setBusy(false);
                setMessage("Saved for this demonstration.");
              }, 900);
            }}
          >
            Try saving
          </DS.Button>
          <DS.Text size="small" muted>
            Loading blocks repeat actions.
          </DS.Text>
        </DS.Inline>
      </DS.Stack>
    ),
    IconButton: (
      <DS.Inline>
        <DS.IconButton
          icon="plus"
          label="Add item"
          onClick={() => setMessage("Item added.")}
        />
        <DS.IconButton
          icon="search"
          label="Search items"
          variant="secondary"
          onClick={() => setMessage("Search action activated.")}
        />
        <DS.IconButton
          icon="close"
          label="Close example"
          variant="text"
          onClick={() => setMessage("Close action activated.")}
        />
        <DS.IconButton icon="more" label="More unavailable" disabled />
      </DS.Inline>
    ),
    Icon: (
      <DS.Inline>
        {(
          [
            "plus",
            "close",
            "search",
            "check",
            "chevron-down",
            "chevron-left",
            "chevron-right",
            "info",
            "warning",
            "menu",
            "more",
          ] as const
        ).map((name) => (
          <span key={name} title={name}>
            <DS.Icon name={name} />
          </span>
        ))}
      </DS.Inline>
    ),
    Link: (
      <DS.Inline>
        <DS.Link href="#component-Button">Jump to buttons</DS.Link>
        <DS.Link href="https://example.com" target="_blank">
          Example external link
        </DS.Link>
      </DS.Inline>
    ),
    TextField: (
      <DS.Stack>
        <form
          className="ds-stack"
          noValidate
          onSubmit={(event) => {
            event.preventDefault();
            const valid = event.currentTarget.checkValidity();
            setFormError(valid ? "" : "Enter a valid email address.");
            if (valid) setMessage("Email validated. Nothing was sent.");
            else event.currentTarget.querySelector("input")?.focus();
          }}
        >
          <DS.TextField
            label="Email address"
            type="email"
            name="email"
            required
            placeholder="alex@example.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setFormError("");
            }}
            description="Used for account notifications."
            error={formError}
          />
          <DS.Button type="submit">Validate email</DS.Button>
        </form>
        <DS.Grid>
          <DS.TextField label="Read only" value="Member ID: 1042" readOnly />
          <DS.TextField label="Disabled field" value="Unavailable" disabled />
        </DS.Grid>
      </DS.Stack>
    ),
    Textarea: (
      <DS.Textarea
        label="Notes"
        name="notes"
        maxLength={500}
        placeholder="What should the team know?"
        description="Up to 500 characters."
      />
    ),
    Select: (
      <DS.Select
        label="Visibility"
        options={options}
        defaultValue="team"
        name="visibility"
      />
    ),
    Checkbox: (
      <DS.Stack gap={8}>
        <DS.Checkbox
          label="Send me updates"
          checked={checked}
          onChange={(event) => setChecked(event.target.checked)}
        />
        <DS.Checkbox
          label="Some items selected"
          indeterminate
          onChange={() => setMessage("Mixed checkbox activated.")}
        />
        <DS.Checkbox label="Unavailable preference" disabled />
      </DS.Stack>
    ),
    RadioGroup: (
      <DS.RadioGroup
        label="Who can see your work?"
        options={options}
        value={radio}
        onValueChange={setRadio}
        name="gallery-visibility"
      />
    ),
    Switch: (
      <DS.Stack>
        <DS.Switch
          label="Enable notifications"
          name="notifications"
          checked={switchOn}
          onCheckedChange={setSwitchOn}
        />
        <DS.Switch
          label="Managed by your team"
          checked
          disabled
          onCheckedChange={() => {}}
        />
      </DS.Stack>
    ),
    Slider: (
      <DS.Slider
        label="Volume"
        value={range}
        onValueChange={setRange}
        formatValue={(value) => `${value}%`}
      />
    ),
    NumberField: (
      <DS.NumberField
        label="Seats"
        defaultValue={3}
        min={1}
        max={100}
        step={1}
        description="Between 1 and 100 seats."
      />
    ),
    DateField: <DS.DateField label="Due date" defaultValue="2026-09-30" />,
    FileUpload: (
      <DS.FileUpload
        label="Attach a file"
        description="Local selection only; no upload occurs."
        multiple
        onChange={(event) =>
          setMessage(
            `${event.target.files?.length ?? 0} file(s) selected locally.`,
          )
        }
      />
    ),
    SearchField: (
      <DS.SearchField
        label="Search projects"
        value={search}
        onValueChange={setSearch}
        placeholder="Search by name"
        description={
          search ? `Searching for “${search}”` : "Type to try the clear action."
        }
      />
    ),
    Combobox: (
      <DS.Combobox
        label="Team"
        options={teams}
        value={combo}
        onValueChange={setCombo}
        placeholder="Find a team"
        description="Type to filter; use arrow keys and Enter to choose."
      />
    ),
    Tabs: (
      <DS.Tabs
        label="Project details"
        items={[
          {
            value: "overview",
            label: "Overview",
            content: <DS.Text>A shared home for your team’s work.</DS.Text>,
          },
          {
            value: "activity",
            label: "Activity",
            content: (
              <DS.Text>Alex updated the component guidelines today.</DS.Text>
            ),
          },
          {
            value: "settings",
            label: "Settings",
            content: (
              <DS.Text>Choose who can view and edit this project.</DS.Text>
            ),
          },
          { value: "locked", label: "Archived", content: null, disabled: true },
        ]}
        value={tab}
        onValueChange={setTab}
      />
    ),
    SegmentedControl: (
      <DS.SegmentedControl
        label="Time period"
        options={[
          { value: "day", label: "Day" },
          { value: "week", label: "Week" },
          { value: "month", label: "Month" },
        ]}
        value={segment}
        onValueChange={setSegment}
      />
    ),
    Breadcrumbs: (
      <DS.Breadcrumbs
        items={[
          { label: "Library", href: "#top" },
          { label: "Navigation", href: "#group-navigation" },
          { label: "Breadcrumbs" },
        ]}
      />
    ),
    Pagination: (
      <DS.Stack gap={8}>
        <DS.Pagination page={page} totalPages={12} onPageChange={setPage} />
        <DS.Text size="small" muted>
          Page {page} of 12
        </DS.Text>
      </DS.Stack>
    ),
    Navigation: (
      <DS.Navigation
        label="Sample navigation"
        items={[
          { label: "Library", href: "#top", current: true },
          { label: "Forms", href: "#group-forms" },
          { label: "Feedback", href: "#group-feedback" },
        ]}
      />
    ),
    Accordion: (
      <DS.Accordion
        label="Common questions"
        items={[
          {
            id: "one",
            title: "What is included?",
            content: (
              <DS.Text>
                Shared components built on the approved Arcade base.
              </DS.Text>
            ),
          },
          {
            id: "two",
            title: "Can I use both themes?",
            content: (
              <DS.Text>
                Yes. Midnight and Daylight share the same semantic color roles.
              </DS.Text>
            ),
          },
          {
            id: "three",
            title: "Unavailable item",
            content: null,
            disabled: true,
          },
        ]}
        value={accordion}
        onValueChange={setAccordion}
      />
    ),
    Collapsible: (
      <DS.Collapsible
        title="Show project details"
        open={expanded}
        onOpenChange={setExpanded}
      >
        <DS.Text>Created by Alex Morgan. Last updated today.</DS.Text>
      </DS.Collapsible>
    ),
    Disclosure: (
      <DS.Disclosure summary="Read the usage note">
        <DS.Text>
          This native disclosure works without custom keyboard handling.
        </DS.Text>
      </DS.Disclosure>
    ),
    Dialog: (
      <>
        <DS.Button onClick={() => setDialog(true)}>Open dialog</DS.Button>
        <DS.Dialog
          open={dialog}
          onOpenChange={setDialog}
          title="Edit project"
          description="Update the name used across your workspace."
          footer={
            <>
              <DS.Button variant="text" onClick={() => setDialog(false)}>
                Cancel
              </DS.Button>
              <DS.Button
                onClick={() => {
                  setDialog(false);
                  setMessage("Project changes saved for this demonstration.");
                }}
              >
                Save changes
              </DS.Button>
            </>
          }
        >
          <DS.TextField
            label="Project name"
            defaultValue="Interface foundations"
          />
        </DS.Dialog>
      </>
    ),
    Drawer: (
      <>
        <DS.Button variant="secondary" onClick={() => setDrawer(true)}>
          Open details
        </DS.Button>
        <DS.Drawer
          open={drawer}
          onOpenChange={setDrawer}
          title="Project details"
          description="Everything you need to know."
          footer={<DS.Button onClick={() => setDrawer(false)}>Done</DS.Button>}
        >
          <DS.DescriptionList
            items={[
              { term: "Owner", description: "Alex Morgan" },
              { term: "Status", description: "Ready for review" },
              { term: "Updated", description: "Today" },
            ]}
          />
        </DS.Drawer>
      </>
    ),
    Popover: (
      <DS.Popover
        label="View sharing"
        title="Sharing settings"
        open={popover}
        onOpenChange={setPopover}
      >
        <DS.Stack gap={16}>
          <DS.Text size="small">
            Anyone on your team can view this project.
          </DS.Text>
          <DS.Button
            variant="secondary"
            onClick={() => {
              setPopover(false);
              setMessage("Sharing link copied for this demonstration.");
            }}
          >
            Try share action
          </DS.Button>
        </DS.Stack>
      </DS.Popover>
    ),
    Tooltip: (
      <DS.Tooltip content="The time this project was last changed.">
        <DS.Inline gap={8}>
          <DS.Icon name="info" />
          Last updated
        </DS.Inline>
      </DS.Tooltip>
    ),
    DropdownMenu: (
      <DS.DropdownMenu
        label="Project actions"
        items={[
          {
            id: "edit",
            label: "Edit project",
            onSelect: () => setMessage("Edit project selected."),
          },
          {
            id: "duplicate",
            label: "Duplicate",
            onSelect: () => setMessage("Duplicate selected."),
          },
          {
            id: "archive",
            label: "Archive",
            disabled: true,
            onSelect: () => {},
          },
          {
            id: "remove",
            label: "Remove",
            destructive: true,
            onSelect: () => setMessage("Remove selected. Nothing was deleted."),
          },
        ]}
      />
    ),
    Alert: (
      <DS.Stack gap={12}>
        {alert ? (
          <DS.Alert
            title="All changes saved"
            tone="success"
            onDismiss={() => setAlert(false)}
          >
            Your team has the latest version.
          </DS.Alert>
        ) : (
          <DS.Button variant="text" onClick={() => setAlert(true)}>
            Restore notification
          </DS.Button>
        )}
        <DS.Alert title="A connection is needed" tone="warning">
          Your changes are waiting to sync.
        </DS.Alert>
        <DS.Alert title="Something needs attention" tone="error">
          Check the email address and try again.
        </DS.Alert>
        <DS.Alert title="A helpful detail" tone="info">
          You can change these preferences at any time.
        </DS.Alert>
      </DS.Stack>
    ),
    Badge: (
      <DS.Inline>
        {(["neutral", "info", "success", "warning", "error"] as const).map(
          (tone, index) => (
            <DS.Badge tone={tone} key={tone}>
              {
                ["Draft", "In progress", "Ready", "Needs review", "Failed"][
                  index
                ]
              }
            </DS.Badge>
          ),
        )}
      </DS.Inline>
    ),
    Spinner: (
      <DS.Inline>
        <DS.Spinner label="Loading projects" />
        <DS.Text size="small">Loading projects</DS.Text>
      </DS.Inline>
    ),
    Progress: (
      <DS.Stack>
        <DS.Progress label="Files processed" value={range} />
        <DS.Progress label="Preparing files" />
      </DS.Stack>
    ),
    Skeleton: (
      <div aria-busy="true" aria-label="Loading project summary">
        <DS.Stack gap={12}>
          <DS.Skeleton width="40%" height={24} />
          <DS.Skeleton />
          <DS.Skeleton width="75%" />
        </DS.Stack>
      </div>
    ),
    EmptyState: (
      <DS.EmptyState
        title="No projects yet"
        description="Create a project to give your work a home."
        icon={<DS.Icon name="plus" size={24} />}
        action={
          <DS.Button
            onClick={() => setMessage("Create project action activated.")}
          >
            Create project
          </DS.Button>
        }
      />
    ),
    ToastProvider: <ToastExample />,
    Avatar: (
      <DS.Inline>
        <DS.Avatar name="Alex Morgan" size="small" />
        <DS.Avatar name="Sam Rivera" />
        <DS.Avatar name="Jules Park" size="large" />
      </DS.Inline>
    ),
    DescriptionList: (
      <DS.DescriptionList
        items={[
          { term: "Owner", description: "Alex Morgan" },
          { term: "Visibility", description: "Team" },
          {
            term: "Status",
            description: <DS.Badge tone="success">Ready</DS.Badge>,
          },
        ]}
      />
    ),
    List: (
      <DS.List
        label="Project members"
        items={[
          {
            id: "alex",
            primary: "Alex Morgan",
            secondary: "Designer",
            leading: <DS.Avatar name="Alex Morgan" />,
            trailing: <DS.Badge>Owner</DS.Badge>,
          },
          {
            id: "sam",
            primary: "Sam Rivera",
            secondary: "Engineer",
            leading: <DS.Avatar name="Sam Rivera" />,
            trailing: <DS.Badge>Member</DS.Badge>,
          },
        ]}
      />
    ),
    Table: (
      <DS.Table
        caption="Project library"
        rows={rows}
        rowKey={(row) => row.id}
        sort={sort}
        onSortChange={setSort}
        columns={[
          {
            key: "name",
            header: "Project",
            cell: (row) => row.name,
            sortValue: (row) => row.name,
          },
          { key: "owner", header: "Owner", cell: (row) => row.owner },
          {
            key: "status",
            header: "Status",
            cell: (row) => (
              <DS.Badge tone={row.status === "Ready" ? "success" : "neutral"}>
                {row.status}
              </DS.Badge>
            ),
          },
          {
            key: "count",
            header: "Items",
            cell: (row) => row.count,
            sortValue: (row) => row.count,
            align: "end",
          },
        ]}
      />
    ),
    Tag: (
      <DS.Inline>
        {tags.map((tag) => (
          <DS.Tag
            key={tag}
            removeLabel={`Remove ${tag}`}
            onRemove={() =>
              setTags((current) => current.filter((value) => value !== tag))
            }
          >
            {tag}
          </DS.Tag>
        ))}
        <DS.Tag>Read only</DS.Tag>
        <DS.Button
          variant="text"
          onClick={() => setTags(["Design", "Engineering"])}
        >
          Reset tags
        </DS.Button>
      </DS.Inline>
    ),
    Heading: (
      <DS.Stack gap={16}>
        <DS.Heading level={2}>Everything in its place.</DS.Heading>
        <DS.Heading level={3}>A little room to breathe.</DS.Heading>
      </DS.Stack>
    ),
    Text: (
      <DS.Stack gap={8}>
        <DS.Text>
          Pick up where you left off. Your notes, files, and ideas are right
          here.
        </DS.Text>
        <DS.Text muted size="small">
          Last edited today at 10:42
        </DS.Text>
      </DS.Stack>
    ),
    VisuallyHidden: (
      <DS.Text>
        Extra context can be available to assistive technology.
        <DS.VisuallyHidden>
          {" "}
          This sentence is visually hidden.
        </DS.VisuallyHidden>
      </DS.Text>
    ),
    Stack: (
      <DS.Stack gap={8}>
        {["First", "Second", "Third"].map((text) => (
          <div className="library-layout-block" key={text}>
            {text}
          </div>
        ))}
      </DS.Stack>
    ),
    Inline: (
      <DS.Inline>
        {["One", "Two", "Three"].map((text) => (
          <DS.Badge key={text}>{text}</DS.Badge>
        ))}
      </DS.Inline>
    ),
    Grid: (
      <DS.Grid minWidth={120}>
        {["One", "Two", "Three"].map((text) => (
          <div className="library-layout-block" key={text}>
            {text}
          </div>
        ))}
      </DS.Grid>
    ),
    Container: (
      <DS.Container>
        <div className="library-layout-block">
          Centered content with consistent gutters.
        </div>
      </DS.Container>
    ),
    Separator: (
      <DS.Stack gap={16}>
        <DS.Text>One group of content</DS.Text>
        <DS.Separator />
        <DS.Text>Another group of content</DS.Text>
      </DS.Stack>
    ),
    Card: (
      <DS.Card
        title="Interface foundations"
        description="A shared visual language."
        footer={
          <DS.Button
            variant="secondary"
            onClick={() => setMessage("Project opened for this demonstration.")}
          >
            View project
          </DS.Button>
        }
      >
        <DS.Text>Precise in its construction. Effortless in use.</DS.Text>
      </DS.Card>
    ),
  };
  const filtered = componentCatalog
    .map((group) => ({
      ...group,
      components: group.components.filter((component) =>
        `${component.name} ${component.description}`
          .toLowerCase()
          .includes(query.toLowerCase()),
      ),
    }))
    .filter((group) => group.components.length);
  return (
    <DS.DesignSystemProvider
      theme={theme}
      reducedMotion={reducedMotion}
      className="library-shell"
    >
      <a className="library-skip" href="#library-content">
        Skip to components
      </a>
      <aside className="library-sidebar">
        <a href="#top" className="library-brand">
          Design System<span>Arcade component library</span>
        </a>
        <DS.Navigation
          label="Component groups"
          items={componentCatalog.map((group) => ({
            label: group.label,
            href: `#group-${group.id}`,
          }))}
        />
        <div className="library-sidebar-bottom">
          <DS.Badge tone="success">Base approved</DS.Badge>
          <DS.Text size="small" muted>
            Midnight + Daylight
          </DS.Text>
          <DS.Button variant="text" onClick={onFoundations}>
            Foundation studies
          </DS.Button>
        </div>
      </aside>
      <main id="library-content" className="library-main">
        <header id="top" className="library-header">
          <div>
            <p className="library-eyebrow">THE SHARED LIBRARY</p>
            <h1>
              Familiar pieces.
              <br />
              Ready to build with.
            </h1>
            <DS.Text muted>
              Explore the complete component set. Every example uses the
              approved Arcade foundations.
            </DS.Text>
          </div>
          <DS.SegmentedControl
            label="Color theme"
            options={[
              { value: "midnight", label: "Midnight" },
              { value: "daylight", label: "Daylight" },
            ]}
            value={theme}
            onValueChange={(value) => onThemeChange(value as ThemeId)}
          />
        </header>
        <div className="library-toolbar">
          <DS.SearchField
            label="Find a component"
            value={query}
            onValueChange={setQuery}
            placeholder="Search components"
          />
          <DS.Checkbox
            label="Reduce motion"
            checked={reducedMotion}
            onChange={(event) => setReducedMotion(event.target.checked)}
          />
        </div>
        <p role="status" className="library-status">
          {message}
        </p>
        {filtered.length === 0 && (
          <DS.EmptyState
            title="No matching components"
            description="Try another component name."
            action={
              <DS.Button onClick={() => setQuery("")}>Clear search</DS.Button>
            }
          />
        )}
        {filtered.map((group) => (
          <section
            key={group.id}
            id={`group-${group.id}`}
            className="library-group"
          >
            <div className="library-group-heading">
              <DS.Heading>{group.label}</DS.Heading>
              <DS.Text muted size="small">
                {group.description}
              </DS.Text>
            </div>
            <div className="library-examples">
              {group.components.map((component) => (
                <Specimen
                  key={component.name}
                  name={component.name}
                  description={component.description}
                >
                  {examples[component.name]}
                </Specimen>
              ))}
            </div>
          </section>
        ))}
        <footer className="library-footer">
          <DS.Text size="small" muted>
            Design System ·{" "}
            {componentCatalog.reduce(
              (count, group) => count + group.components.length,
              0,
            )}{" "}
            components · Approved Arcade base
          </DS.Text>
        </footer>
      </main>
    </DS.DesignSystemProvider>
  );
}
export default function ComponentGallery() {
  const [theme, setTheme] = useState<ThemeId>("midnight");
  const [foundations, setFoundations] = useState(false);
  return foundations ? (
    <>
      <div className="library-return">
        <button type="button" onClick={() => setFoundations(false)}>
          ← Back to component library
        </button>
      </div>
      <FoundationWorkbench />
    </>
  ) : (
    <DS.DesignSystemProvider theme={theme}>
      <DS.ToastProvider>
        <GalleryContent
          theme={theme}
          onThemeChange={setTheme}
          onFoundations={() => setFoundations(true)}
        />
      </DS.ToastProvider>
    </DS.DesignSystemProvider>
  );
}

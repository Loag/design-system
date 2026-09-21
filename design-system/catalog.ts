/** Public v1 scope. Each entry has an exported component and a live gallery example. */
export const componentCatalog = [
  {
    id: "actions",
    label: "Actions",
    description: "Clear actions, consistent targets, predictable feedback.",
    components: [
      {
        name: "Button",
        description:
          "Primary, secondary, neutral, text, danger, disabled, and loading.",
      },
      { name: "IconButton", description: "A named action with a 44px target." },
      {
        name: "Icon",
        description: "Eleven shared symbols; 16, 20, and 24px sizes.",
      },
      { name: "Link", description: "Navigation with a visible underline." },
    ],
  },
  {
    id: "forms",
    label: "Forms",
    description: "Native controls and accessible labels, help, and validation.",
    components: [
      {
        name: "TextField",
        description: "Text, email, password, and other native input types.",
      },
      {
        name: "Textarea",
        description: "Multi-line input with native length constraints.",
      },
      { name: "Select", description: "Native single or multiple selection." },
      {
        name: "Checkbox",
        description: "Checked, unchecked, mixed, and disabled states.",
      },
      {
        name: "RadioGroup",
        description: "A named set of mutually exclusive options.",
      },
      {
        name: "Switch",
        description: "A controlled on/off preference with optional form value.",
      },
      { name: "Slider", description: "Keyboard-adjustable numeric range." },
      {
        name: "NumberField",
        description: "Native numeric input with min, max, and step.",
      },
      { name: "DateField", description: "Native date entry and picker." },
      {
        name: "FileUpload",
        description:
          "Local file selection; upload transport belongs to the application.",
      },
      { name: "SearchField", description: "Search entry with a clear action." },
      {
        name: "Combobox",
        description: "Searchable single selection with keyboard navigation.",
      },
    ],
  },
  {
    id: "navigation",
    label: "Navigation",
    description: "Move between views, pages, and sections.",
    components: [
      {
        name: "Tabs",
        description: "Linked tab panels with roving keyboard focus.",
      },
      {
        name: "SegmentedControl",
        description: "A compact native radio choice.",
      },
      { name: "Breadcrumbs", description: "A semantic location trail." },
      {
        name: "Pagination",
        description: "Bounded page navigation with ellipses.",
      },
      {
        name: "Navigation",
        description: "Named link navigation with current-page indication.",
      },
    ],
  },
  {
    id: "disclosure",
    label: "Disclosure & overlays",
    description: "Reveal details and focused tasks without losing context.",
    components: [
      {
        name: "Accordion",
        description: "Single or multiple expandable sections.",
      },
      { name: "Collapsible", description: "A controlled detail region." },
      {
        name: "Disclosure",
        description: "A native details/summary disclosure.",
      },
      {
        name: "Dialog",
        description: "Modal focus containment, Escape, and focus restoration.",
      },
      {
        name: "Drawer",
        description: "A side sheet with the same modal behavior.",
      },
      {
        name: "Popover",
        description:
          "Nonmodal details dismissed by Escape or outside interaction.",
      },
      {
        name: "Tooltip",
        description: "A short hint on hover or keyboard focus.",
      },
      {
        name: "DropdownMenu",
        description:
          "Arrow keys, typeahead, disabled items, and action selection.",
      },
    ],
  },
  {
    id: "feedback",
    label: "Feedback",
    description: "Status that remains understandable without color alone.",
    components: [
      {
        name: "Alert",
        description: "Informational, success, warning, and error notices.",
      },
      { name: "Badge", description: "Compact textual status." },
      { name: "Spinner", description: "An announced loading state." },
      {
        name: "Progress",
        description: "Determinate and indeterminate native progress.",
      },
      {
        name: "Skeleton",
        description: "A static decorative loading placeholder.",
      },
      {
        name: "EmptyState",
        description: "An explanation and a useful next action.",
      },
      {
        name: "ToastProvider",
        description:
          "Transient or persistent notifications; timers pause on hover/focus.",
      },
    ],
  },
  {
    id: "data",
    label: "Data display",
    description: "Readable people, records, and metadata.",
    components: [
      { name: "Avatar", description: "A named image with initials fallback." },
      { name: "DescriptionList", description: "Semantic term/value pairs." },
      {
        name: "List",
        description:
          "Primary and secondary content with leading/trailing details.",
      },
      {
        name: "Table",
        description:
          "Semantic tabular data, sorting, overflow, and empty state.",
      },
      { name: "Tag", description: "Static or removable labels." },
    ],
  },
  {
    id: "layout",
    label: "Layout & type",
    description: "Approved foundations and simple composition primitives.",
    components: [
      {
        name: "DesignSystemProvider",
        description: "Scoped Midnight/Daylight colors and reduced motion.",
      },
      {
        name: "Heading",
        description: "Semantic heading levels using the approved type scale.",
      },
      {
        name: "Text",
        description: "Body and small text, with optional muted treatment.",
      },
      {
        name: "VisuallyHidden",
        description:
          "Screen-reader content without a visible layout footprint.",
      },
      { name: "Stack", description: "Vertical spacing from the shared scale." },
      { name: "Inline", description: "Wrapping horizontal composition." },
      {
        name: "Grid",
        description: "Responsive columns with a minimum content width.",
      },
      {
        name: "Container",
        description: "Centered content with consistent gutters.",
      },
      { name: "Separator", description: "A semantic horizontal divider." },
      {
        name: "Card",
        description:
          "A flat content panel with optional heading, description, and footer.",
      },
    ],
  },
] as const;

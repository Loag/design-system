/** Approved Arcade color roles. No React or application dependencies. */
export const colorRoles = {
  canvas: "Page background.",
  surface: "Raised content surfaces and input backgrounds.",
  text: "Primary readable text.",
  textMuted: "Supporting text, descriptions, and metadata.",
  border: "Quiet dividers and structural boundaries.",
  borderInput: "Visible outlines around editable controls.",
  surfaceSubtle: "Neutral secondary controls and disabled backgrounds.",
  action: "Primary actions and their tinted backgrounds.",
  focus: "Keyboard focus rings and active input borders.",
  onAction: "Text on a solid action fill; tinted buttons use action instead.",
  selection: "Selected options, checkboxes, and identity accents.",
  link: "Links, text actions, and secondary action emphasis.",
  highlight: "Non-status introductory emphasis.",
  detail: "Small non-status accents such as section numbers.",
  success: "Positive feedback and enabled switch state.",
  warning: "Conditions that require attention.",
  error: "Errors and failed validation.",
} as const;

export type ColorRole = keyof typeof colorRoles;
export type ThemeId = "midnight" | "daylight";
export type Theme = {
  readonly id: ThemeId;
  readonly name: string;
  readonly description: string;
  readonly colorScheme: "dark" | "light";
  readonly colors: Readonly<Record<ColorRole, `#${string}`>>;
};

export const themes = {
  midnight: {
    id: "midnight",
    name: "Arcade / midnight",
    colorScheme: "dark",
    description:
      "Deeper indigo surfaces with jewel-like blue, violet, jade, bronze, and moss. Original text colors stay clear.",
    colors: {
      canvas: "#10121c",
      surface: "#191d2b",
      text: "#e2e8ff",
      textMuted: "#aeb9d7",
      border: "#333c55",
      borderInput: "#72809f",
      surfaceSubtle: "#252c40",
      action: "#889ce7",
      focus: "#889ce7",
      onAction: "#171925",
      selection: "#bb8cdf",
      link: "#4bb9a6",
      highlight: "#d48f65",
      detail: "#a8bb62",
      success: "#9ece6a",
      warning: "#e0af68",
      error: "#f7768e",
    },
  },
  daylight: {
    id: "daylight",
    name: "Arcade / daylight",
    colorScheme: "light",
    description:
      "The light counterpart to Midnight: cool pale surfaces, indigo ink, and the same blue, violet, jade, bronze, and moss roles.",
    colors: {
      canvas: "#f1f3f9",
      surface: "#ffffff",
      text: "#242b43",
      textMuted: "#59647e",
      border: "#d4daea",
      borderInput: "#7c88a3",
      surfaceSubtle: "#e4e8f3",
      action: "#3f55a4",
      focus: "#3f55a4",
      onAction: "#ffffff",
      selection: "#744196",
      link: "#146357",
      highlight: "#8d4925",
      detail: "#4e6019",
      success: "#42682d",
      warning: "#855f12",
      error: "#a13b45",
    },
  },
} as const satisfies Record<ThemeId, Theme>;

export const defaultTheme: ThemeId = "midnight";

/** Stable CSS names are shared by every theme. */
export const colorVariables = {
  canvas: "--color-canvas",
  surface: "--color-surface",
  text: "--color-text",
  textMuted: "--color-text-muted",
  border: "--color-border",
  borderInput: "--color-border-input",
  surfaceSubtle: "--color-surface-subtle",
  action: "--color-action",
  focus: "--color-focus",
  onAction: "--color-on-action",
  selection: "--color-selection",
  link: "--color-link",
  highlight: "--color-highlight",
  detail: "--color-detail",
  success: "--color-success",
  warning: "--color-warning",
  error: "--color-error",
} as const satisfies Record<ColorRole, `--color-${string}`>;

export function themeToCssVariables(
  theme: Theme,
): Record<`--color-${string}`, string> & { colorScheme: "dark" | "light" } {
  const variables = Object.fromEntries(
    (Object.keys(colorVariables) as ColorRole[]).map((role) => [
      colorVariables[role],
      theme.colors[role],
    ]),
  );
  return {
    ...variables,
    "--color-swatch-outline": "#30352d12",
    colorScheme: theme.colorScheme,
  };
}

export const accentRoles = [
  "action",
  "selection",
  "link",
  "highlight",
  "detail",
] as const;

/** Shared color treatments; these preserve the approved translucent fills. */
export const colorTreatments = { fill: 12, hover: 20 } as const;
export function tintedColor(
  color: string,
  percent: number = colorTreatments.fill,
): string {
  return `color-mix(in srgb, ${color} ${percent}%, transparent)`;
}

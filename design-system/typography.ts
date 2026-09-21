/** Approved Trebuchet stack and Current scale, plus local-font comparison options. */
export const fontCandidates = {
  current: {
    label: "Humanist · Current",
    family: '"Trebuchet MS", "Segoe UI", sans-serif',
    description:
      "The current rounded, open letterforms. Trebuchet MS where installed; Segoe UI or the browser sans-serif otherwise.",
  },
  system: {
    label: "System · Native",
    family: '-apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
    description:
      "The operating system’s interface font. Its appearance varies between devices.",
  },
  generous: {
    label: "Verdana · Open",
    family: "Verdana, Geneva, sans-serif",
    description:
      "Wider letterforms and generous internal space. Verdana where installed, with local fallbacks.",
  },
  avenir: {
    label: "Avenir Next · Geometric",
    family: '"Avenir Next", Avenir, "Segoe UI", sans-serif',
    description:
      "A geometric sans-serif direction with a softer feel. Uses Avenir Next or Avenir if installed; otherwise Segoe UI or the browser sans-serif.",
  },
  helvetica: {
    label: "Helvetica Neue · Neutral",
    family: '"Helvetica Neue", Helvetica, Arial, sans-serif',
    description:
      "A restrained, neutral sans-serif. Uses Helvetica Neue if installed, then Helvetica or Arial.",
  },
  gill: {
    label: "Gill Sans · Humanist",
    family: '"Gill Sans", "Gill Sans MT", Calibri, sans-serif',
    description:
      "A more distinctive humanist direction. Uses Gill Sans if installed, then Calibri or the browser sans-serif.",
  },
  arial: {
    label: "Arial · Familiar",
    family: "Arial, Helvetica, sans-serif",
    description:
      "A familiar sans-serif baseline. Uses Arial if installed, then Helvetica or the browser sans-serif.",
  },
  tahoma: {
    label: "Tahoma · Compact",
    family: "Tahoma, Verdana, sans-serif",
    description:
      "A compact interface direction. Uses Tahoma if installed, then Verdana or the browser sans-serif.",
  },
  georgia: {
    label: "Georgia · Serif",
    family: 'Georgia, "Times New Roman", serif',
    description:
      "A serif alternative for comparing reading texture and personality. Uses Georgia if installed, then Times New Roman or the browser serif.",
  },
  charter: {
    label: "Charter · Reading",
    family: 'Charter, "Bitstream Charter", Georgia, serif',
    description:
      "A sturdy reading-oriented serif. Uses Charter if installed; otherwise Georgia or the browser serif.",
  },
  menlo: {
    label: "Menlo · Monospace",
    family: 'Menlo, Consolas, "Liberation Mono", monospace',
    description:
      "An equal-width direction for a more technical feel. Uses Menlo if installed, then Consolas, Liberation Mono, or the browser monospace.",
  },
} as const;
export type FontCandidate = keyof typeof fontCandidates;

export const typeScales = {
  current: {
    label: "Current",
    heading: 28,
    headingLine: 34,
    body: 16,
    bodyLine: 26,
    labelSize: 13,
    labelLine: 20,
    button: 14,
  },
  roomier: {
    label: "Roomier",
    heading: 30,
    headingLine: 38,
    body: 17,
    bodyLine: 28,
    labelSize: 14,
    labelLine: 22,
    button: 15,
  },
} as const;
export type TypeScale = keyof typeof typeScales;

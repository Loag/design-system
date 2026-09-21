/** Approved spacing scale and Comfortable default, plus Compact comparison. Values are pixels. */
export const spacingScale = [4, 8, 12, 16, 24, 32, 48] as const;

export const densityPresets = {
  comfortable: {
    label: "Comfortable",
    controlHeight: 44,
    controlPaddingY: 8,
    controlPaddingX: 16,
    labelGap: 8,
    fieldGap: 24,
    groupGap: 32,
    panelPadding: 24,
    inlineGap: 12,
    sectionGap: 32,
  },
  compact: {
    label: "Compact",
    controlHeight: 36,
    controlPaddingY: 4,
    controlPaddingX: 12,
    labelGap: 4,
    fieldGap: 16,
    groupGap: 24,
    panelPadding: 16,
    inlineGap: 8,
    sectionGap: 24,
  },
} as const;
export type Density = keyof typeof densityPresets;

export function spacingToCssVariables(
  density: Density,
): Record<`--${string}`, string> {
  const preset = densityPresets[density];
  return {
    ...Object.fromEntries(
      spacingScale.map((value) => [`--space-${value}`, `${value}px`]),
    ),
    "--control-height": `${preset.controlHeight}px`,
    "--control-padding-y": `${preset.controlPaddingY}px`,
    "--control-padding-x": `${preset.controlPaddingX}px`,
    "--label-gap": `${preset.labelGap}px`,
    "--field-gap": `${preset.fieldGap}px`,
    "--group-gap": `${preset.groupGap}px`,
    "--panel-padding": `${preset.panelPadding}px`,
    "--inline-gap": `${preset.inlineGap}px`,
    "--section-gap": `${preset.sectionGap}px`,
  };
}

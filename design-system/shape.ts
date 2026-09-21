/** Approved Current geometry, with Crisp and Soft comparison options. */
export const shapePresets = {
  current: { label: "Current", control: 5, panel: 7, small: 4 },
  crisp: { label: "Crisp", control: 3, panel: 4, small: 2 },
  soft: { label: "Soft", control: 8, panel: 12, small: 6 },
} as const;
export type Shape = keyof typeof shapePresets;
export type BorderStyle = "standard" | "defined";
export type Elevation = "flat" | "raised";

export function shapeToCssVariables(
  shape: Shape,
  border: BorderStyle,
  elevation: Elevation,
  dark: boolean,
): Record<`--${string}`, string> {
  const preset = shapePresets[shape];
  return {
    "--radius-control": `${preset.control}px`,
    "--radius-panel": `${preset.panel}px`,
    "--radius-small": `${preset.small}px`,
    "--border-control-width": border === "defined" ? "2px" : "1px",
    "--action-outline-width": border === "defined" ? "2px" : "1px",
    "--panel-shadow":
      elevation === "flat"
        ? "none"
        : dark
          ? "0 4px 16px rgb(0 0 0 / 24%), 0 1px 3px rgb(0 0 0 / 20%)"
          : "0 4px 16px rgb(0 0 0 / 7%), 0 1px 3px rgb(0 0 0 / 6%)",
  };
}

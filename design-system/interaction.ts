/** Approved interaction geometry and Quick timing, plus comparison options. */
export const motionPresets = {
  instant: { label: "Instant", duration: 0 },
  quick: { label: "Quick · Current", duration: 140 },
  gentle: { label: "Gentle", duration: 220 },
} as const;
export type Motion = keyof typeof motionPresets;
export const iconSizes = [16, 20, 24] as const;
export const interactionGeometry = {
  focusWidth: 2,
  focusOffset: 4,
  iconStroke: 2,
} as const;

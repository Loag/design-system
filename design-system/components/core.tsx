"use client";

import { type ComponentProps, type CSSProperties, type ReactNode } from "react";
import { themes, themeToCssVariables, type ThemeId } from "../colors";
import { spacingToCssVariables } from "../spacing";
import { shapeToCssVariables } from "../shape";
import { fontCandidates, typeScales } from "../typography";
import { motionPresets, interactionGeometry } from "../interaction";

export type DesignSystemProviderProps = ComponentProps<"div"> & {
  theme?: ThemeId;
  reducedMotion?: boolean;
};
/** Import styles.css once. A nested provider can independently change theme. */
export function DesignSystemProvider({
  theme = "midnight",
  reducedMotion = false,
  className = "",
  style,
  ...props
}: DesignSystemProviderProps) {
  return (
    <div
      {...props}
      data-theme={theme}
      data-reduced-motion={reducedMotion || undefined}
      className={`ds-root ${className}`}
      style={
        {
          ...themeToCssVariables(themes[theme]),
          ...spacingToCssVariables("comfortable"),
          ...shapeToCssVariables(
            "current",
            "standard",
            "flat",
            theme === "midnight",
          ),
          "--ds-font-family": fontCandidates.current.family,
          "--type-heading": `${typeScales.current.heading}px`,
          "--type-heading-line": `${typeScales.current.headingLine}px`,
          "--type-body": `${typeScales.current.body}px`,
          "--type-body-line": `${typeScales.current.bodyLine}px`,
          "--type-label": `${typeScales.current.labelSize}px`,
          "--type-label-line": `${typeScales.current.labelLine}px`,
          "--type-button": `${typeScales.current.button}px`,
          "--motion-duration": `${motionPresets.quick.duration}ms`,
          "--focus-width": `${interactionGeometry.focusWidth}px`,
          "--focus-offset": `${interactionGeometry.focusOffset}px`,
          ...style,
        } as CSSProperties
      }
    />
  );
}

export type ButtonProps = ComponentProps<"button"> & {
  variant?: "primary" | "secondary" | "neutral" | "danger" | "text";
  loading?: boolean;
  loadingLabel?: string;
};
export function Button({
  variant = "primary",
  loading = false,
  loadingLabel = "Loading…",
  disabled,
  type = "button",
  className = "",
  children,
  onClick,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      disabled={disabled}
      aria-disabled={loading || props["aria-disabled"]}
      aria-busy={loading || props["aria-busy"]}
      className={`ds-button ds-button--${variant} ${className}`}
      onClick={(event) => {
        if (
          disabled ||
          loading ||
          props["aria-disabled"] === true ||
          props["aria-disabled"] === "true"
        ) {
          event.preventDefault();
          return;
        }
        onClick?.(event);
      }}
    >
      {loading ? loadingLabel : children}
    </button>
  );
}

export type IconName =
  | "plus"
  | "close"
  | "search"
  | "check"
  | "chevron-down"
  | "chevron-left"
  | "chevron-right"
  | "info"
  | "warning"
  | "menu"
  | "more";
export type IconProps = Omit<ComponentProps<"span">, "children"> & {
  name: IconName;
  size?: 16 | 20 | 24;
};
/** Decorative geometry; name the containing action rather than the icon. */
export function Icon({
  name,
  size = 20,
  className = "",
  style,
  ...props
}: IconProps) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={`ds-icon ds-icon--${name} ${className}`}
      style={{ "--ds-icon-size": `${size}px`, ...style } as CSSProperties}
    >
      {name === "info"
        ? "i"
        : name === "warning"
          ? "!"
          : name === "more"
            ? "···"
            : null}
    </span>
  );
}
export type IconButtonProps = Omit<ButtonProps, "children" | "aria-label"> & {
  label: string;
  icon: IconName;
};
export function IconButton({
  label,
  icon,
  className = "",
  ...props
}: IconButtonProps) {
  return (
    <Button
      {...props}
      aria-label={label}
      className={`ds-icon-button ${className}`}
    >
      <Icon name={icon} />
    </Button>
  );
}
export function Link({
  className = "",
  rel,
  target,
  ...props
}: ComponentProps<"a">) {
  return (
    <a
      {...props}
      target={target}
      rel={
        target === "_blank" ? `${rel ?? ""} noopener noreferrer`.trim() : rel
      }
      className={`ds-link ${className}`}
    />
  );
}
export function VisuallyHidden(props: ComponentProps<"span">) {
  return <span {...props} className={`ds-sr-only ${props.className ?? ""}`} />;
}
export function Heading({
  level = 2,
  className = "",
  ...props
}: ComponentProps<"h2"> & { level?: 1 | 2 | 3 | 4 | 5 | 6 }) {
  const Tag = `h${level}` as "h2";
  return <Tag {...props} className={`ds-heading ${className}`} />;
}
export function Text({
  muted = false,
  size = "body",
  className = "",
  ...props
}: ComponentProps<"p"> & { muted?: boolean; size?: "body" | "small" }) {
  return (
    <p
      {...props}
      className={`ds-text ds-text--${size}${muted ? " ds-muted" : ""} ${className}`}
    />
  );
}
export type Space = 4 | 8 | 12 | 16 | 24 | 32 | 48;
export type LayoutProps = ComponentProps<"div"> & { gap?: Space };
export function Stack({
  gap = 24,
  className = "",
  style,
  ...props
}: LayoutProps) {
  return (
    <div
      {...props}
      className={`ds-stack ${className}`}
      style={{ gap, ...style }}
    />
  );
}
export function Inline({
  gap = 12,
  className = "",
  style,
  ...props
}: LayoutProps) {
  return (
    <div
      {...props}
      className={`ds-inline ${className}`}
      style={{ gap, ...style }}
    />
  );
}
export function Grid({
  gap = 24,
  minWidth = 240,
  className = "",
  style,
  ...props
}: LayoutProps & { minWidth?: number }) {
  return (
    <div
      {...props}
      className={`ds-grid ${className}`}
      style={
        { gap, "--ds-grid-min": `${minWidth}px`, ...style } as CSSProperties
      }
    />
  );
}
export function Container({ className = "", ...props }: ComponentProps<"div">) {
  return <div {...props} className={`ds-container ${className}`} />;
}
export function Separator({ className = "", ...props }: ComponentProps<"hr">) {
  return <hr {...props} className={`ds-separator ${className}`} />;
}
export type CardProps = Omit<ComponentProps<"section">, "title"> & {
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
};
export function Card({
  title,
  description,
  footer,
  children,
  className = "",
  ...props
}: CardProps) {
  return (
    <section {...props} className={`ds-card ${className}`}>
      {title && <Heading level={3}>{title}</Heading>}
      {description && (
        <Text muted size="small">
          {description}
        </Text>
      )}
      {children}
      {footer && <div className="ds-card-footer">{footer}</div>}
    </section>
  );
}

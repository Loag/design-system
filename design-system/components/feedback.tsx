"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ComponentProps,
  type ReactNode,
  type CSSProperties,
} from "react";
import { Icon, IconButton, Heading, Text } from "./core";
export type Tone = "neutral" | "info" | "success" | "warning" | "error";
export type AlertProps = Omit<ComponentProps<"div">, "title"> & {
  title: ReactNode;
  tone?: Tone;
  onDismiss?: () => void;
  dismissLabel?: string;
};
export function Alert({
  title,
  tone = "info",
  onDismiss,
  dismissLabel = "Dismiss notification",
  className = "",
  children,
  role = "status",
  ...props
}: AlertProps) {
  return (
    <div
      {...props}
      role={role}
      className={`ds-alert ds-tone-${tone} ${className}`}
    >
      <Icon
        name={
          tone === "success"
            ? "check"
            : tone === "error" || tone === "warning"
              ? "warning"
              : "info"
        }
      />
      <div>
        <p className="ds-alert-title">{title}</p>
        {children && <div className="ds-alert-content">{children}</div>}
      </div>
      {onDismiss && (
        <IconButton
          variant="text"
          label={dismissLabel}
          icon="close"
          onClick={onDismiss}
        />
      )}
    </div>
  );
}
export type BadgeProps = ComponentProps<"span"> & { tone?: Tone };
export function Badge({
  tone = "neutral",
  className = "",
  ...props
}: BadgeProps) {
  return (
    <span {...props} className={`ds-badge ds-tone-${tone} ${className}`} />
  );
}
export type SpinnerProps = Omit<ComponentProps<"span">, "children"> & {
  label?: string;
};
export function Spinner({
  label = "Loading",
  className = "",
  ...props
}: SpinnerProps) {
  return (
    <span {...props} role="status" className={`ds-spinner-wrap ${className}`}>
      <span className="ds-spinner" aria-hidden="true" />
      <span className="ds-sr-only">{label}</span>
    </span>
  );
}
export type ProgressProps = { label: string; value?: number; max?: number };
export function Progress({ label, value, max = 100 }: ProgressProps) {
  const limit = Math.max(1, max);
  const current =
    value === undefined ? undefined : Math.max(0, Math.min(value, limit));
  return (
    <label className="ds-progress">
      <span>
        {label}
        {current !== undefined && (
          <span className="ds-muted">
            {" "}
            {Math.round((current / limit) * 100)}%
          </span>
        )}
      </span>
      <progress value={current} max={limit} />
    </label>
  );
}
export function Skeleton({
  width = "100%",
  height = 20,
  className = "",
  style,
  ...props
}: Omit<ComponentProps<"span">, "children"> & {
  width?: CSSProperties["width"];
  height?: CSSProperties["height"];
}) {
  return (
    <span
      {...props}
      aria-hidden="true"
      className={`ds-skeleton ${className}`}
      style={{ width, height, ...style }}
    />
  );
}
export type EmptyStateProps = {
  title: string;
  description?: string;
  action?: ReactNode;
  icon?: ReactNode;
};
export function EmptyState({
  title,
  description,
  action,
  icon,
}: EmptyStateProps) {
  return (
    <div className="ds-empty-state">
      {icon}
      <Heading level={3}>{title}</Heading>
      {description && <Text muted>{description}</Text>}
      {action}
    </div>
  );
}
export type ToastInput = {
  title: string;
  description?: string;
  tone?: Tone;
  duration?: number;
};
type ToastRecord = ToastInput & { id: number };
type ToastContextValue = {
  notify: (toast: ToastInput) => number;
  dismiss: (id: number) => void;
};
const ToastContext = createContext<ToastContextValue | null>(null);
export function useToast() {
  const context = useContext(ToastContext);
  if (!context) throw new Error("useToast must be used within ToastProvider");
  return context;
}
function ToastItem({
  toast,
  dismiss,
}: {
  toast: ToastRecord;
  dismiss: () => void;
}) {
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const remaining = useRef(toast.duration ?? 6000);
  const paused = hovered || focused;
  useEffect(() => {
    if (paused || remaining.current <= 0) return;
    const started = Date.now();
    const timer = setTimeout(dismiss, remaining.current);
    return () => {
      clearTimeout(timer);
      remaining.current = Math.max(
        0,
        remaining.current - (Date.now() - started),
      );
    };
  }, [paused, dismiss]);
  return (
    <div
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => setFocused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
    >
      <Alert title={toast.title} tone={toast.tone} onDismiss={dismiss}>
        {toast.description}
      </Alert>
    </div>
  );
}
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<ToastRecord[]>([]);
  const counter = useRef(0);
  function dismiss(id: number) {
    setToasts((current) => current.filter((toast) => toast.id !== id));
  }
  function notify(toast: ToastInput) {
    const id = ++counter.current;
    setToasts((current) => [...current, { ...toast, id }]);
    return id;
  }
  return (
    <ToastContext value={{ notify, dismiss }}>
      {children}
      <div className="ds-toasts" role="region" aria-label="Notifications">
        {toasts.map((toast) => (
          <ToastItem
            key={toast.id}
            toast={toast}
            dismiss={() => dismiss(toast.id)}
          />
        ))}
      </div>
    </ToastContext>
  );
}

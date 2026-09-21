"use client";

import {
  useEffect,
  useId,
  useRef,
  useState,
  type ReactNode,
  type ComponentProps,
} from "react";
import { Button, Icon, IconButton, Heading } from "./core";

export type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  footer?: ReactNode;
  closeLabel?: string;
  initialFocusRef?: { readonly current: HTMLElement | null };
  closeOnOutsideClick?: boolean;
};
function Modal({
  open,
  onOpenChange,
  title,
  description,
  children,
  footer,
  closeLabel = "Close dialog",
  initialFocusRef,
  closeOnOutsideClick = false,
  drawer = false,
}: DialogProps & { drawer?: boolean }) {
  const id = useId();
  const dialog = useRef<HTMLDialogElement>(null);
  const focusRef = useRef(initialFocusRef);
  const outsidePress = useRef(false);
  const internalCloses = useRef(0);
  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (open && !node.open) {
      const previous = document.activeElement as HTMLElement | null;
      node.showModal();
      (
        focusRef.current?.current ??
        node.querySelector<HTMLElement>("[data-dialog-title]")
      )?.focus();
      return () => {
        if (node.open) {
          internalCloses.current++;
          node.close();
        }
        if (previous?.isConnected) previous.focus();
      };
    }
    if (!open && node.open) {
      internalCloses.current++;
      node.close();
    }
  }, [open]);
  return (
    <dialog
      ref={dialog}
      className={`ds-dialog${drawer ? " ds-drawer" : ""}`}
      aria-labelledby={`${id}-title`}
      aria-describedby={description ? `${id}-description` : undefined}
      onCancel={(event) => {
        event.preventDefault();
        onOpenChange(false);
      }}
      onClose={() => {
        if (internalCloses.current) {
          internalCloses.current--;
          return;
        }
        if (open) onOpenChange(false);
      }}
      onPointerDown={(event) => {
        outsidePress.current = event.target === event.currentTarget;
      }}
      onClick={(event) => {
        if (
          closeOnOutsideClick &&
          outsidePress.current &&
          event.target === event.currentTarget
        )
          onOpenChange(false);
        outsidePress.current = false;
      }}
    >
      <div className="ds-dialog-surface">
        <div className="ds-dialog-header">
          <Heading id={`${id}-title`} data-dialog-title tabIndex={-1}>
            {title}
          </Heading>
          <IconButton
            label={closeLabel}
            variant="text"
            icon="close"
            onClick={() => onOpenChange(false)}
          />
        </div>
        {description && (
          <p id={`${id}-description`} className="ds-description">
            {description}
          </p>
        )}
        <div className="ds-dialog-body">{children}</div>
        {footer && <div className="ds-dialog-footer">{footer}</div>}
      </div>
    </dialog>
  );
}
export function Dialog(props: DialogProps) {
  return <Modal {...props} />;
}
export function Drawer(props: DialogProps) {
  return <Modal {...props} drawer />;
}
export type TooltipProps = { content: string; children: ReactNode };
export function Tooltip({ content, children }: TooltipProps) {
  const id = useId();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const open = (hovered || focused) && !dismissed;
  return (
    <span
      className="ds-tooltip-wrap"
      onPointerEnter={() => {
        setHovered(true);
        setDismissed(false);
      }}
      onPointerLeave={() => setHovered(false)}
      onFocus={() => {
        setFocused(true);
        setDismissed(false);
      }}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget))
          setFocused(false);
      }}
      onKeyDown={(event) => {
        if (event.key === "Escape") setDismissed(true);
      }}
    >
      <span tabIndex={0} aria-describedby={id} className="ds-tooltip-anchor">
        {children}
      </span>
      <span id={id} role="tooltip" hidden={!open} className="ds-tooltip">
        {content}
      </span>
    </span>
  );
}
export type PopoverProps = {
  label: string;
  title: string;
  children: ReactNode;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};
export function Popover({
  label,
  title,
  children,
  open,
  onOpenChange,
}: PopoverProps) {
  const id = useId();
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const change = useRef(onOpenChange);
  useEffect(() => {
    change.current = onOpenChange;
  });
  useEffect(() => {
    if (!open) return;
    panel.current?.focus();
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) change.current(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function close() {
    onOpenChange(false);
    trigger.current?.focus();
  }
  return (
    <div
      className="ds-popover-wrap"
      ref={root}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }}
      onBlur={(event) => {
        if (open && !event.currentTarget.contains(event.relatedTarget))
          onOpenChange(false);
      }}
    >
      <Button
        ref={trigger}
        variant="secondary"
        aria-expanded={open}
        aria-controls={id}
        aria-haspopup="dialog"
        onClick={() => onOpenChange(!open)}
      >
        {label}
      </Button>
      <div
        id={id}
        ref={panel}
        role="dialog"
        aria-labelledby={`${id}-title`}
        tabIndex={-1}
        hidden={!open}
        className="ds-popover"
      >
        <div className="ds-dialog-header">
          <Heading level={3} id={`${id}-title`}>
            {title}
          </Heading>
          <IconButton
            label="Close popover"
            icon="close"
            variant="text"
            onClick={close}
          />
        </div>
        {children}
      </div>
    </div>
  );
}
export type MenuItem = {
  id: string;
  label: string;
  onSelect: () => void;
  disabled?: boolean;
  destructive?: boolean;
};
export type DropdownMenuProps = {
  label: string;
  items: readonly MenuItem[];
  disabled?: boolean;
};
export function DropdownMenu({ label, items, disabled }: DropdownMenuProps) {
  const id = useId();
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const startAtEnd = useRef(false);
  const search = useRef({ value: "", time: 0 });
  useEffect(() => {
    if (!open) return;
    const available = refs.current.filter((node) => node && !node.disabled);
    (startAtEnd.current ? available.at(-1) : available[0])?.focus();
    const outside = (event: PointerEvent) => {
      if (!root.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);
  function close(restore = true) {
    setOpen(false);
    if (restore) trigger.current?.focus();
  }
  return (
    <div
      ref={root}
      className="ds-menu-wrap"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) close(false);
      }}
    >
      <Button
        ref={trigger}
        variant="secondary"
        disabled={disabled}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => {
          startAtEnd.current = false;
          setOpen(!open);
        }}
        onKeyDown={(event) => {
          if (["ArrowDown", "ArrowUp"].includes(event.key)) {
            event.preventDefault();
            startAtEnd.current = event.key === "ArrowUp";
            setOpen(true);
          }
        }}
      >
        {label}
        <Icon name="chevron-down" />
      </Button>
      <div
        id={id}
        role="menu"
        aria-label={label}
        hidden={!open}
        className="ds-menu"
        onKeyDown={(event) => {
          const available = refs.current.filter(
            (node): node is HTMLButtonElement => !!node && !node.disabled,
          );
          const index = available.indexOf(
            document.activeElement as HTMLButtonElement,
          );
          let next: HTMLButtonElement | undefined;
          if (event.key === "ArrowDown")
            next = available[(index + 1) % available.length];
          else if (event.key === "ArrowUp")
            next = available[(index - 1 + available.length) % available.length];
          else if (event.key === "Home") next = available[0];
          else if (event.key === "End") next = available.at(-1);
          else if (event.key === "Escape") {
            event.preventDefault();
            event.stopPropagation();
            close();
          } else if (event.key === "Tab") {
            close(false);
          } else if (
            event.key.length === 1 &&
            !event.ctrlKey &&
            !event.metaKey &&
            !event.altKey &&
            event.key !== " "
          ) {
            const now = Date.now();
            search.current.value =
              (now - search.current.time < 700 ? search.current.value : "") +
              event.key.toLowerCase();
            search.current.time = now;
            next = [
              ...available.slice(index + 1),
              ...available.slice(0, index + 1),
            ].find((node) =>
              node.textContent?.toLowerCase().startsWith(search.current.value),
            );
          }
          if (next) {
            event.preventDefault();
            next.focus();
          }
        }}
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            ref={(node) => {
              refs.current[index] = node;
            }}
            role="menuitem"
            tabIndex={-1}
            type="button"
            disabled={item.disabled}
            className={item.destructive ? "ds-destructive" : ""}
            onClick={() => {
              close();
              item.onSelect();
            }}
          >
            {item.label}
          </button>
        ))}
      </div>
    </div>
  );
}
export type DisclosureProps = ComponentProps<"details"> & { summary: string };
export function Disclosure({
  summary,
  children,
  className = "",
  ...props
}: DisclosureProps) {
  return (
    <details {...props} className={`ds-disclosure ${className}`}>
      <summary>{summary}</summary>
      <div>{children}</div>
    </details>
  );
}

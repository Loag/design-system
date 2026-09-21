"use client";

import {
  useId,
  useRef,
  type ComponentProps,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { Button, Icon } from "./core";

export type TabItem = {
  value: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
};
export type TabsProps = {
  label: string;
  items: readonly TabItem[];
  value: string;
  onValueChange: (value: string) => void;
  orientation?: "horizontal" | "vertical";
};
export function Tabs({
  label,
  items,
  value,
  onValueChange,
  orientation = "horizontal",
}: TabsProps) {
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  function move(event: KeyboardEvent, index: number) {
    const enabled = items
      .map((item, i) => (item.disabled ? -1 : i))
      .filter((i) => i >= 0);
    let target: number | undefined;
    const previous = orientation === "horizontal" ? "ArrowLeft" : "ArrowUp";
    const next = orientation === "horizontal" ? "ArrowRight" : "ArrowDown";
    if (event.key === next)
      target = enabled[(enabled.indexOf(index) + 1) % enabled.length];
    if (event.key === previous)
      target =
        enabled[(enabled.indexOf(index) - 1 + enabled.length) % enabled.length];
    if (event.key === "Home") target = enabled[0];
    if (event.key === "End") target = enabled.at(-1);
    if (target !== undefined) {
      event.preventDefault();
      onValueChange(items[target].value);
      refs.current[target]?.focus();
    }
  }
  const selected = items.findIndex(
    (item) => item.value === value && !item.disabled,
  );
  const first = items.findIndex((item) => !item.disabled);
  return (
    <div className="ds-tabs">
      <div
        className="ds-tab-list"
        role="tablist"
        aria-label={label}
        aria-orientation={orientation}
      >
        {items.map((item, index) => (
          <button
            key={item.value}
            ref={(node) => {
              refs.current[index] = node;
            }}
            type="button"
            role="tab"
            id={`${id}-tab-${index}`}
            aria-controls={`${id}-panel-${index}`}
            aria-selected={index === selected}
            tabIndex={index === (selected < 0 ? first : selected) ? 0 : -1}
            disabled={item.disabled}
            onClick={() => onValueChange(item.value)}
            onKeyDown={(event) => move(event, index)}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.value}
          id={`${id}-panel-${index}`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== selected}
          tabIndex={0}
          className="ds-tab-panel"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
export type SegmentedControlProps = {
  label: string;
  options: readonly { value: string; label: string; disabled?: boolean }[];
  value: string;
  onValueChange: (value: string) => void;
  disabled?: boolean;
  name?: string;
};
export function SegmentedControl({
  label,
  options,
  value,
  onValueChange,
  disabled,
  name,
}: SegmentedControlProps) {
  const id = useId();
  return (
    <fieldset className="ds-segmented" disabled={disabled}>
      <legend className="ds-sr-only">{label}</legend>
      {options.map((option) => (
        <label key={option.value}>
          <input
            type="radio"
            name={name ?? id}
            value={option.value}
            checked={option.value === value}
            disabled={option.disabled}
            onChange={() => onValueChange(option.value)}
          />
          <span>{option.label}</span>
        </label>
      ))}
    </fieldset>
  );
}
export type BreadcrumbsProps = {
  items: readonly { label: string; href?: string }[];
  label?: string;
};
export function Breadcrumbs({ items, label = "Breadcrumb" }: BreadcrumbsProps) {
  return (
    <nav className="ds-breadcrumbs" aria-label={label}>
      <ol>
        {items.map((item, index) => (
          <li key={`${item.label}-${index}`}>
            {index > 0 && <Icon name="chevron-right" size={16} />}
            {index === items.length - 1 ? (
              <span aria-current="page">{item.label}</span>
            ) : (
              <a href={item.href}>{item.label}</a>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export type PaginationProps = {
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  label?: string;
  disabled?: boolean;
};
export function Pagination({
  page,
  totalPages,
  onPageChange,
  label = "Pagination",
  disabled = false,
}: PaginationProps) {
  const total = Math.max(1, Math.floor(totalPages));
  const current = Math.min(total, Math.max(1, Math.floor(page)));
  const pages = [...new Set([1, current - 1, current, current + 1, total])]
    .filter((number) => number >= 1 && number <= total)
    .sort((a, b) => a - b);
  return (
    <nav className="ds-pagination" aria-label={label}>
      <Button
        variant="text"
        disabled={disabled || current === 1}
        onClick={() => onPageChange(current - 1)}
      >
        Previous
      </Button>
      {pages.map((number, i) => (
        <span key={number}>
          {i > 0 && number - pages[i - 1] > 1 && (
            <span className="ds-pagination-gap" aria-hidden="true">
              …
            </span>
          )}
          <Button
            variant={number === current ? "primary" : "text"}
            aria-label={`Page ${number}`}
            aria-current={number === current ? "page" : undefined}
            disabled={disabled}
            onClick={() => onPageChange(number)}
          >
            {number}
          </Button>
        </span>
      ))}
      <Button
        variant="text"
        disabled={disabled || current === total}
        onClick={() => onPageChange(current + 1)}
      >
        Next
      </Button>
    </nav>
  );
}
export type NavigationProps = {
  label: string;
  items: readonly { label: string; href: string; current?: boolean }[];
};
export function Navigation({ label, items }: NavigationProps) {
  return (
    <nav className="ds-navigation" aria-label={label}>
      <ul>
        {items.map((item) => (
          <li key={item.href}>
            <a
              href={item.href}
              aria-current={item.current ? "page" : undefined}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
export type AccordionItem = {
  id: string;
  title: string;
  content: ReactNode;
  disabled?: boolean;
};
export type AccordionProps = {
  items: readonly AccordionItem[];
  label: string;
  value: readonly string[];
  onValueChange: (value: string[]) => void;
  multiple?: boolean;
  headingLevel?: 2 | 3 | 4;
};
export function Accordion({
  items,
  label,
  value,
  onValueChange,
  multiple = false,
  headingLevel = 3,
}: AccordionProps) {
  const id = useId();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const Heading = `h${headingLevel}` as "h3";
  return (
    <div className="ds-accordion" role="group" aria-label={label}>
      {items.map((item, index) => {
        const open = value.includes(item.id);
        return (
          <div key={item.id}>
            <Heading>
              <button
                ref={(node) => {
                  refs.current[index] = node;
                }}
                type="button"
                disabled={item.disabled}
                id={`${id}-trigger-${index}`}
                aria-expanded={open}
                aria-controls={`${id}-content-${index}`}
                onClick={() =>
                  onValueChange(
                    open
                      ? value.filter((v) => v !== item.id)
                      : multiple
                        ? [...value, item.id]
                        : [item.id],
                  )
                }
                onKeyDown={(event) => {
                  const enabled = refs.current.filter(
                    (node) => node && !node.disabled,
                  );
                  const current = enabled.indexOf(event.currentTarget);
                  const next =
                    event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? enabled.length - 1
                        : event.key === "ArrowDown"
                          ? (current + 1) % enabled.length
                          : event.key === "ArrowUp"
                            ? (current - 1 + enabled.length) % enabled.length
                            : -1;
                  if (next >= 0) {
                    event.preventDefault();
                    enabled[next]?.focus();
                  }
                }}
              >
                {item.title}
                <Icon
                  name="chevron-down"
                  className={open ? "ds-rotated" : ""}
                />
              </button>
            </Heading>
            <div
              id={`${id}-content-${index}`}
              aria-labelledby={`${id}-trigger-${index}`}
              hidden={!open}
              className="ds-accordion-content"
            >
              {item.content}
            </div>
          </div>
        );
      })}
    </div>
  );
}
export type CollapsibleProps = Omit<ComponentProps<"div">, "title"> & {
  title: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  disabled?: boolean;
};
export function Collapsible({
  title,
  open,
  onOpenChange,
  disabled,
  children,
  className = "",
  ...props
}: CollapsibleProps) {
  const id = useId();
  return (
    <div {...props} className={`ds-collapsible ${className}`}>
      <Button
        variant="text"
        disabled={disabled}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => onOpenChange(!open)}
      >
        {title}
        <Icon name="chevron-down" className={open ? "ds-rotated" : ""} />
      </Button>
      <div id={id} hidden={!open}>
        {children}
      </div>
    </div>
  );
}

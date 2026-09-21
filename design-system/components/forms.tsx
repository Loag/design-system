"use client";

import {
  useId,
  useRef,
  useState,
  useEffect,
  type ComponentProps,
  type ReactNode,
  type KeyboardEvent,
} from "react";
import { Icon, IconButton } from "./core";

type FieldContent = {
  label: ReactNode;
  description?: ReactNode;
  error?: ReactNode;
};
function useField(
  id: string | undefined,
  description: ReactNode,
  error: ReactNode,
  describedBy?: string,
) {
  const generated = useId();
  const fieldId = id ?? generated;
  const descriptionId = description ? `${fieldId}-description` : undefined;
  const errorId = error ? `${fieldId}-error` : undefined;
  return {
    id: fieldId,
    descriptionId,
    errorId,
    describedBy:
      [describedBy, descriptionId, errorId].filter(Boolean).join(" ") ||
      undefined,
  };
}
function FieldShell({
  field,
  label,
  description,
  error,
  children,
  className = "",
}: FieldContent & {
  field: ReturnType<typeof useField>;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`ds-field ${className}`}>
      <label htmlFor={field.id}>{label}</label>
      {children}
      {description && (
        <p id={field.descriptionId} className="ds-description">
          {description}
        </p>
      )}
      {error && (
        <p id={field.errorId} className="ds-error">
          {error}
        </p>
      )}
    </div>
  );
}
export type TextFieldProps = Omit<ComponentProps<"input">, "children"> &
  FieldContent;
export function TextField({
  label,
  description,
  error,
  id,
  className,
  "aria-describedby": describedBy,
  ...props
}: TextFieldProps) {
  const field = useField(id, description, error, describedBy);
  return (
    <FieldShell {...{ field, label, description, error, className }}>
      <input
        {...props}
        id={field.id}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={field.describedBy}
      />
    </FieldShell>
  );
}
export type TextareaProps = ComponentProps<"textarea"> & FieldContent;
export function Textarea({
  label,
  description,
  error,
  id,
  className,
  "aria-describedby": describedBy,
  rows = 4,
  ...props
}: TextareaProps) {
  const field = useField(id, description, error, describedBy);
  return (
    <FieldShell {...{ field, label, description, error, className }}>
      <textarea
        {...props}
        rows={rows}
        id={field.id}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={field.describedBy}
      />
    </FieldShell>
  );
}
export type SelectOption = { value: string; label: string; disabled?: boolean };
export type SelectProps = Omit<ComponentProps<"select">, "children"> &
  FieldContent & { options: readonly SelectOption[]; placeholder?: string };
export function Select({
  label,
  description,
  error,
  id,
  className,
  "aria-describedby": describedBy,
  options,
  placeholder,
  ...props
}: SelectProps) {
  const field = useField(id, description, error, describedBy);
  return (
    <FieldShell {...{ field, label, description, error, className }}>
      <select
        {...props}
        id={field.id}
        aria-invalid={error ? true : props["aria-invalid"]}
        aria-describedby={field.describedBy}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
    </FieldShell>
  );
}
export type CheckboxProps = Omit<
  ComponentProps<"input">,
  "type" | "children"
> & { label: ReactNode; indeterminate?: boolean };
export function Checkbox({
  label,
  indeterminate = false,
  className = "",
  ref,
  ...props
}: CheckboxProps) {
  return (
    <label className={`ds-checkbox ${className}`}>
      <input
        {...props}
        ref={(node) => {
          if (node) node.indeterminate = indeterminate;
          if (typeof ref === "function") return ref(node);
          if (ref) ref.current = node;
        }}
        type="checkbox"
        aria-checked={indeterminate ? "mixed" : props["aria-checked"]}
      />
      <span>{label}</span>
    </label>
  );
}
export type RadioGroupProps = Omit<ComponentProps<"fieldset">, "onChange"> &
  FieldContent & {
    name?: string;
    options: readonly SelectOption[];
    value?: string;
    defaultValue?: string;
    onValueChange?: (value: string) => void;
    required?: boolean;
  };
export function RadioGroup({
  label,
  description,
  error,
  name,
  options,
  value,
  defaultValue,
  onValueChange,
  required,
  className = "",
  ...props
}: RadioGroupProps) {
  const id = useId();
  return (
    <fieldset
      {...props}
      className={`ds-radio-group ${className}`}
      aria-describedby={
        [
          description ? `${id}-description` : "",
          error ? `${id}-error` : "",
          props["aria-describedby"],
        ]
          .filter(Boolean)
          .join(" ") || undefined
      }
    >
      <legend>{label}</legend>
      {description && (
        <p id={`${id}-description`} className="ds-description">
          {description}
        </p>
      )}
      <div className="ds-inline">
        {options.map((option) => (
          <label key={option.value} className="ds-radio">
            <input
              type="radio"
              name={name ?? id}
              value={option.value}
              required={required}
              disabled={option.disabled}
              checked={value !== undefined ? value === option.value : undefined}
              defaultChecked={
                value === undefined ? defaultValue === option.value : undefined
              }
              aria-invalid={error ? true : undefined}
              onChange={() => onValueChange?.(option.value)}
            />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className="ds-error">
          {error}
        </p>
      )}
    </fieldset>
  );
}
export type SwitchProps = Omit<
  ComponentProps<"button">,
  "children" | "role" | "aria-checked" | "onChange" | "value" | "name"
> & {
  label: ReactNode;
  checked: boolean;
  onCheckedChange: (checked: boolean) => void;
  name?: string;
  value?: string;
};
export function Switch({
  label,
  checked,
  onCheckedChange,
  name,
  value = "on",
  className = "",
  onClick,
  ...props
}: SwitchProps) {
  return (
    <>
      <button
        {...props}
        type="button"
        role="switch"
        aria-checked={checked}
        className={`ds-switch ${className}`}
        onClick={(event) => {
          if (props.disabled) return;
          onClick?.(event);
          if (!event.defaultPrevented) onCheckedChange(!checked);
        }}
      >
        <span>{label}</span>
        <span className="ds-switch-track" aria-hidden="true">
          <span />
        </span>
      </button>
      {name && (
        <input
          type="hidden"
          name={name}
          value={value}
          disabled={props.disabled || !checked}
          form={props.form}
        />
      )}
    </>
  );
}
export type SliderProps = Omit<
  TextFieldProps,
  "type" | "value" | "defaultValue" | "onChange"
> & {
  value: number;
  onValueChange: (value: number) => void;
  min?: number;
  max?: number;
  step?: number;
  formatValue?: (value: number) => string;
};
export function Slider({
  label,
  value,
  onValueChange,
  min = 0,
  max = 100,
  step = 1,
  formatValue = String,
  ...props
}: SliderProps) {
  return (
    <TextField
      {...props}
      label={
        <>
          {label} <span className="ds-muted">{formatValue(value)}</span>
        </>
      }
      type="range"
      min={min}
      max={max}
      step={step}
      value={value}
      aria-valuetext={formatValue(value)}
      onChange={(event) => onValueChange(Number(event.target.value))}
    />
  );
}
export function NumberField(props: Omit<TextFieldProps, "type">) {
  return <TextField {...props} type="number" />;
}
export function DateField(props: Omit<TextFieldProps, "type">) {
  return <TextField {...props} type="date" />;
}
export function FileUpload(
  props: Omit<TextFieldProps, "type" | "value" | "defaultValue">,
) {
  return <TextField {...props} type="file" />;
}
export type SearchFieldProps = Omit<
  TextFieldProps,
  "type" | "value" | "defaultValue" | "onChange"
> & { value: string; onValueChange: (value: string) => void };
export function SearchField({
  value,
  onValueChange,
  ...props
}: SearchFieldProps) {
  return (
    <div className="ds-search-field">
      <TextField
        {...props}
        type="search"
        value={value}
        onChange={(event) => onValueChange(event.target.value)}
      />
      {value && !props.disabled && !props.readOnly && (
        <IconButton
          className="ds-search-clear"
          label="Clear search"
          variant="text"
          icon="close"
          onClick={(event) => {
            onValueChange("");
            event.currentTarget.parentElement?.querySelector("input")?.focus();
          }}
        />
      )}
    </div>
  );
}
export type ComboboxProps = FieldContent & {
  id?: string;
  name?: string;
  options: readonly SelectOption[];
  value: string;
  onValueChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  required?: boolean;
};
/** Single-select searchable list. Uncommitted text is restored on blur. */
export function Combobox({
  label,
  description,
  error,
  id,
  name,
  options,
  value,
  onValueChange,
  placeholder,
  disabled,
  required,
}: ComboboxProps) {
  const field = useField(id, description, error);
  const [query, setQuery] = useState<string | null>(null);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState(-1);
  const root = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);
  const selected = options.find((option) => option.value === value);
  const visible = options.filter(
    (option) =>
      query === null ||
      option.label.toLowerCase().includes(query.toLowerCase()),
  );
  const enabled = visible
    .map((option, index) => (option.disabled ? -1 : index))
    .filter((index) => index >= 0);
  const listId = `${field.id}-list`;
  function choose(option: SelectOption) {
    if (option.disabled) return;
    onValueChange(option.value);
    setQuery(null);
    setOpen(false);
    setActive(-1);
    input.current?.focus();
  }
  useEffect(() => {
    input.current?.setCustomValidity(
      query !== null && query.length > 0
        ? "Choose an option from the list."
        : "",
    );
  }, [query]);
  useEffect(() => {
    if (open && active >= 0)
      document
        .getElementById(`${listId}-${active}`)
        ?.scrollIntoView?.({ block: "nearest" });
  }, [active, open, listId]);
  function onKeyDown(event: KeyboardEvent<HTMLInputElement>) {
    if (event.key === "ArrowDown" || event.key === "ArrowUp") {
      event.preventDefault();
      setOpen(true);
      const index = enabled.indexOf(active);
      setActive(
        event.key === "ArrowDown"
          ? (enabled[(index + 1) % enabled.length] ?? -1)
          : (enabled[(index <= 0 ? enabled.length : index) - 1] ?? -1),
      );
    } else if (
      event.key === "Enter" &&
      open &&
      active >= 0 &&
      visible[active]
    ) {
      event.preventDefault();
      choose(visible[active]);
    } else if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false);
      setQuery(null);
      setActive(-1);
    } else if (event.key === "Tab") {
      setOpen(false);
      setQuery(null);
    }
  }
  return (
    <div
      className="ds-combobox"
      ref={root}
      onBlur={(event) => {
        if (!root.current?.contains(event.relatedTarget)) {
          setOpen(false);
          setQuery(null);
          setActive(-1);
        }
      }}
    >
      <FieldShell {...{ field, label, description, error }}>
        <div className="ds-combobox-input">
          <input
            ref={input}
            id={field.id}
            role="combobox"
            aria-autocomplete="list"
            aria-expanded={open && !disabled}
            aria-controls={listId}
            aria-activedescendant={
              open && active >= 0 ? `${listId}-${active}` : undefined
            }
            aria-describedby={field.describedBy}
            aria-invalid={error ? true : undefined}
            autoComplete="off"
            required={required}
            disabled={disabled}
            placeholder={placeholder}
            value={query ?? selected?.label ?? ""}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(-1);
              setOpen(true);
              if (!event.target.value) onValueChange("");
            }}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            onKeyDown={onKeyDown}
          />
          <Icon name="chevron-down" />
        </div>
      </FieldShell>
      <input type="hidden" name={name} value={value} disabled={disabled} />
      <div className="ds-combobox-list" hidden={!open || disabled}>
        <ul
          id={listId}
          role="listbox"
          aria-label={typeof label === "string" ? label : "Options"}
        >
          {visible.map((option, index) => (
            <li
              key={option.value}
              id={`${listId}-${index}`}
              role="option"
              aria-selected={option.value === value}
              aria-disabled={option.disabled || undefined}
              data-active={index === active || undefined}
              onPointerDown={(event) => event.preventDefault()}
              onClick={() => choose(option)}
            >
              {option.label}
            </li>
          ))}
        </ul>
        {visible.length === 0 && <p role="status">No matching options</p>}
      </div>
    </div>
  );
}

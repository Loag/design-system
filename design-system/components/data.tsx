"use client";
import { useState, type ReactNode, type ComponentProps } from "react";
import { Icon } from "./core";

export type AvatarProps = Omit<ComponentProps<"span">, "children"> & {
  name: string;
  src?: string;
  size?: "small" | "medium" | "large";
};
export function Avatar({
  name,
  src,
  size = "medium",
  className = "",
  ...props
}: AvatarProps) {
  const [failedSrc, setFailedSrc] = useState<string | undefined>();
  const initials =
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word[0] ?? "")
      .join("")
      .toUpperCase() || "?";
  return (
    <span
      {...props}
      role="img"
      aria-label={name}
      className={`ds-avatar ds-avatar--${size} ${className}`}
    >
      {src && src !== failedSrc ? (
        <img src={src} alt="" onError={() => setFailedSrc(src)} />
      ) : (
        <span aria-hidden="true">{initials}</span>
      )}
    </span>
  );
}
export type DescriptionListProps = {
  items: readonly { term: string; description: ReactNode }[];
};
export function DescriptionList({ items }: DescriptionListProps) {
  return (
    <dl className="ds-description-list">
      {items.map((item, i) => (
        <div key={`${item.term}-${i}`}>
          <dt>{item.term}</dt>
          <dd>{item.description}</dd>
        </div>
      ))}
    </dl>
  );
}
export type ListProps = {
  items: readonly {
    id: string;
    primary: ReactNode;
    secondary?: ReactNode;
    leading?: ReactNode;
    trailing?: ReactNode;
  }[];
  label: string;
};
export function List({ items, label }: ListProps) {
  return (
    <ul className="ds-list" aria-label={label}>
      {items.map((item) => (
        <li key={item.id}>
          {item.leading}
          <div className="ds-list-content">
            <div>{item.primary}</div>
            {item.secondary && (
              <div className="ds-description">{item.secondary}</div>
            )}
          </div>
          {item.trailing}
        </li>
      ))}
    </ul>
  );
}
export type TableColumn<T> = {
  key: string;
  header: string;
  cell: (row: T) => ReactNode;
  sortValue?: (row: T) => string | number;
  align?: "start" | "end";
};
export type TableProps<T> = {
  caption: string;
  rows: readonly T[];
  columns: readonly TableColumn<T>[];
  rowKey: (row: T) => string;
  emptyMessage?: string;
  sort?: { key: string; direction: "ascending" | "descending" };
  onSortChange?: (sort: {
    key: string;
    direction: "ascending" | "descending";
  }) => void;
};
export function Table<T>({
  caption,
  rows,
  columns,
  rowKey,
  emptyMessage = "No records to show.",
  sort,
  onSortChange,
}: TableProps<T>) {
  const column = columns.find((item) => item.key === sort?.key);
  const ordered =
    column?.sortValue && sort
      ? [...rows].sort((a, b) => {
          const av = column.sortValue!(a),
            bv = column.sortValue!(b);
          const result =
            typeof av === "number" && typeof bv === "number"
              ? av - bv
              : String(av).localeCompare(String(bv));
          return sort.direction === "ascending" ? result : -result;
        })
      : rows;
  return (
    <div
      className="ds-table-wrap"
      tabIndex={0}
      role="region"
      aria-label={caption}
    >
      <table className="ds-table">
        <caption>{caption}</caption>
        <thead>
          <tr>
            {columns.map((item) => (
              <th
                key={item.key}
                scope="col"
                style={{ textAlign: item.align ?? "start" }}
                aria-sort={sort?.key === item.key ? sort.direction : undefined}
              >
                {item.sortValue && onSortChange ? (
                  <button
                    type="button"
                    onClick={() =>
                      onSortChange({
                        key: item.key,
                        direction:
                          sort?.key === item.key &&
                          sort.direction === "ascending"
                            ? "descending"
                            : "ascending",
                      })
                    }
                  >
                    {item.header}
                    <span aria-hidden="true">
                      {sort?.key === item.key
                        ? sort.direction === "ascending"
                          ? " ↑"
                          : " ↓"
                        : " ↕"}
                    </span>
                  </button>
                ) : (
                  item.header
                )}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {ordered.map((row) => (
            <tr key={rowKey(row)}>
              {columns.map((item) => (
                <td key={item.key} style={{ textAlign: item.align ?? "start" }}>
                  {item.cell(row)}
                </td>
              ))}
            </tr>
          ))}
          {ordered.length === 0 && (
            <tr>
              <td colSpan={columns.length}>{emptyMessage}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
export type TagProps = {
  children: ReactNode;
  onRemove?: () => void;
  removeLabel?: string;
  disabled?: boolean;
};
export function Tag({
  children,
  onRemove,
  removeLabel = "Remove tag",
  disabled,
}: TagProps) {
  return (
    <span className="ds-tag">
      {children}
      {onRemove && (
        <button
          type="button"
          disabled={disabled}
          aria-label={removeLabel}
          onClick={onRemove}
        >
          <Icon name="close" size={16} />
        </button>
      )}
    </span>
  );
}

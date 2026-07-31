import { useMemo, useState, type ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import {
  ArrowDown,
  ArrowUp,
  ChevronsUpDown,
  Columns3,
  Download,
  Search,
  TriangleAlert,
} from "lucide-react";
import { Button } from "../primitives/button";
import { Input } from "../primitives/input";
import { Checkbox } from "../primitives/checkbox";
import {
  DropdownMenu,
  DropdownMenuCheckboxItem,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "../primitives/dropdown-menu";
import { EmptyState } from "./EmptyState";
import { TableSkeleton } from "./TableSkeleton";
import { exportToCsv } from "../lib/csv";
import { cn } from "../lib/utils";

export interface Column<T> {
  key: string;
  header: string;
  sortable?: boolean;
  className?: string;
  align?: "left" | "center" | "right";
  width?: string;
  accessor?: (row: T) => string | number;
  cell?: (row: T) => ReactNode;
}

export interface DataTableProps<T> {
  data: T[];
  columns: Column<T>[];
  rowId: (row: T) => string;
  isLoading?: boolean;
  error?: string | null;
  showSearch?: boolean;
  searchPlaceholder?: string;
  pageSize?: number;
  selectable?: boolean;
  /** Controlled selection. Omit both to let the table manage selection internally. */
  selectedKeys?: string[];
  onSelectionChange?: (keys: string[]) => void;
  stickyHeader?: boolean;
  toolbar?: ReactNode;
  exportName?: string;
  emptyTitle?: string;
  emptyDescription?: string;
  emptyIcon?: LucideIcon;
  emptyAction?: ReactNode;
  onRowClick?: (row: T) => void;
}

export function DataTable<T>({
  data,
  columns,
  rowId,
  isLoading,
  error,
  showSearch = true,
  searchPlaceholder = "Search…",
  pageSize = 10,
  selectable = true,
  selectedKeys,
  onSelectionChange,
  stickyHeader = true,
  toolbar,
  exportName = "export",
  emptyTitle = "No records found",
  emptyDescription,
  emptyIcon,
  emptyAction,
  onRowClick,
}: DataTableProps<T>) {
  const [query, setQuery] = useState("");
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState<{ key: string; dir: "asc" | "desc" } | null>(null);
  const [internalSelected, setInternalSelected] = useState<Set<string>>(new Set());
  const [hidden, setHidden] = useState<Set<string>>(new Set());

  const isSelectionControlled = selectedKeys !== undefined;
  const selected = isSelectionControlled ? new Set(selectedKeys) : internalSelected;
  const setSelected = (next: Set<string>) => {
    if (isSelectionControlled) onSelectionChange?.(Array.from(next));
    else setInternalSelected(next);
  };

  const visibleColumns = columns.filter((c) => !hidden.has(c.key));

  const value = (row: T, col: Column<T>) =>
    col.accessor ? col.accessor(row) : ((row as Record<string, unknown>)[col.key] as string);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return data;
    return data.filter((row) =>
      columns.some((c) =>
        String(value(row, c) ?? "")
          .toLowerCase()
          .includes(q),
      ),
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [data, query, columns]);

  const sorted = useMemo(() => {
    if (!sort) return filtered;
    const col = columns.find((c) => c.key === sort.key);
    if (!col) return filtered;
    return [...filtered].sort((a, b) => {
      const av = value(a, col);
      const bv = value(b, col);
      const res =
        typeof av === "number" && typeof bv === "number"
          ? av - bv
          : String(av).localeCompare(String(bv));
      return sort.dir === "asc" ? res : -res;
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filtered, sort, columns]);

  const totalPages = Math.max(1, Math.ceil(sorted.length / pageSize));
  const current = Math.min(page, totalPages);
  const rows = sorted.slice((current - 1) * pageSize, current * pageSize);

  const toggleSort = (key: string) =>
    setSort((prev) =>
      prev?.key !== key ? { key, dir: "asc" } : prev.dir === "asc" ? { key, dir: "desc" } : null,
    );

  const allChecked = rows.length > 0 && rows.every((r) => selected.has(rowId(r)));
  const toggleAll = () => {
    const next = new Set(selected);
    rows.forEach((r) => (allChecked ? next.delete(rowId(r)) : next.add(rowId(r))));
    setSelected(next);
  };

  return (
    <div className="surface animate-rise overflow-hidden">
      <div
        className={cn(
          "flex flex-col gap-3 border-b border-border/60 p-4 lg:flex-row lg:items-center",
          showSearch ? "lg:justify-between" : "lg:justify-end",
        )}
      >
        {showSearch ? (
          <div className="relative w-full lg:max-w-xs">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-muted-foreground/70"
              aria-hidden
            />
            <Input
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                setPage(1);
              }}
              placeholder={searchPlaceholder}
              aria-label="Search table"
              className="h-11 rounded-xl border-border/70 bg-muted/40 pl-10 text-[14px] placeholder:text-muted-foreground/80 hover:bg-muted/60 focus:bg-card"
            />
          </div>
        ) : null}

        <div className="flex flex-wrap items-center gap-2">
          {selected.size > 0 ? (
            <span className="text-xs text-muted-foreground">{selected.size} selected</span>
          ) : null}
          {toolbar}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="outline" size="sm">
                <Columns3 className="size-4" aria-hidden />
                Columns
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Visible columns</DropdownMenuLabel>
              {columns.map((c) => (
                <DropdownMenuCheckboxItem
                  key={c.key}
                  checked={!hidden.has(c.key)}
                  onCheckedChange={() =>
                    setHidden((prev) => {
                      const next = new Set(prev);
                      if (next.has(c.key)) next.delete(c.key);
                      else next.add(c.key);
                      return next;
                    })
                  }
                >
                  {c.header}
                </DropdownMenuCheckboxItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
          <Button
            variant="outline"
            size="sm"
            onClick={() => exportToCsv(exportName, sorted as Record<string, unknown>[])}
          >
            <Download className="size-4" aria-hidden />
            Export
          </Button>
        </div>
      </div>

      {isLoading ? (
        <TableSkeleton columns={visibleColumns.length} />
      ) : error ? (
        <EmptyState title="Something went wrong" description={error} icon={TriangleAlert} />
      ) : rows.length === 0 ? (
        <EmptyState
          title={emptyTitle}
          description={emptyDescription ?? "Try adjusting your search or filters."}
          icon={emptyIcon}
          action={emptyAction}
        />
      ) : (
        <div className="max-h-[68vh] overflow-auto">
          <table className="w-full text-[14px]">
            <thead className={cn("z-10", stickyHeader && "sticky top-0")}>
              <tr className="text-left">
                {selectable ? (
                  <th
                    scope="col"
                    className="w-10 border-b border-border/60 bg-muted/60 px-4 py-3 backdrop-blur-sm"
                  >
                    <Checkbox
                      checked={allChecked}
                      onCheckedChange={toggleAll}
                      aria-label="Select all rows on page"
                    />
                  </th>
                ) : null}
                {visibleColumns.map((c) => (
                  <th
                    key={c.key}
                    scope="col"
                    style={{ width: c.width }}
                    className={cn(
                      "whitespace-nowrap border-b border-border/60 bg-muted/60 px-4 py-3 text-[12px] font-semibold uppercase tracking-[0.06em] text-muted-foreground backdrop-blur-sm",
                      c.align === "center" && "text-center",
                      c.align === "right" && "text-right",
                      c.className,
                    )}
                  >
                    {c.sortable ? (
                      <button
                        type="button"
                        onClick={() => toggleSort(c.key)}
                        className="inline-flex items-center gap-1 rounded-sm text-[12px] font-semibold uppercase tracking-[0.06em] transition-colors hover:text-foreground"
                        aria-label={`Sort by ${c.header}`}
                      >
                        {c.header}
                        {sort?.key === c.key ? (
                          sort.dir === "asc" ? (
                            <ArrowUp className="size-3" aria-hidden />
                          ) : (
                            <ArrowDown className="size-3" aria-hidden />
                          )
                        ) : (
                          <ChevronsUpDown className="size-3 opacity-50" aria-hidden />
                        )}
                      </button>
                    ) : (
                      c.header
                    )}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {rows.map((row) => {
                const id = rowId(row);
                return (
                  <tr
                    key={id}
                    onClick={() => onRowClick?.(row)}
                    className={cn(
                      "transition-colors duration-150 hover:bg-muted/50",
                      onRowClick && "cursor-pointer",
                    )}
                  >
                    {selectable ? (
                      <td className="px-4 py-4" onClick={(e) => e.stopPropagation()}>
                        <Checkbox
                          checked={selected.has(id)}
                          onCheckedChange={() => {
                            const next = new Set(selected);
                            if (next.has(id)) next.delete(id);
                            else next.add(id);
                            setSelected(next);
                          }}
                          aria-label={`Select row ${id}`}
                        />
                      </td>
                    ) : null}
                    {visibleColumns.map((c) => (
                      <td
                        key={c.key}
                        style={{ width: c.width }}
                        className={cn(
                          "px-4 py-3 align-middle",
                          c.align === "center" && "text-center",
                          c.align === "right" && "text-right",
                          c.className,
                        )}
                      >
                        {c.cell ? c.cell(row) : String(value(row, c) ?? "—")}
                      </td>
                    ))}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      <div className="flex flex-col gap-2 border-t border-border/60 px-4 py-3.5 text-sm sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-muted-foreground">
          Showing {rows.length} of {sorted.length} records
        </p>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="sm"
            disabled={current <= 1}
            onClick={() => setPage(current - 1)}
          >
            Previous
          </Button>
          <span className="text-xs text-muted-foreground">
            Page {current} / {totalPages}
          </span>
          <Button
            variant="outline"
            size="sm"
            disabled={current >= totalPages}
            onClick={() => setPage(current + 1)}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  );
}

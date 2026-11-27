import type { ReactNode } from "react";

export interface Column<T> {
  key: string;
  header: string;
  render: (row: T) => ReactNode;
}

interface DataTableProps<T> {
  columns: Column<T>[];
  rows: T[];
  rowKey: (row: T) => string;
  emptyMessage?: string;
}

/** Shared table shell — pages only declare columns. */
export function DataTable<T>({
  columns,
  rows,
  rowKey,
  emptyMessage = "No records yet.",
}: DataTableProps<T>) {
  if (rows.length === 0) {
    return (
      <div className="body-muted rounded-xl border border-dashed border-line bg-surface px-6 py-12 text-center">
        {emptyMessage}
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-line bg-white">
      <table className="body-sm min-w-full text-left">
        <thead className="bg-surface-muted text-ink-muted">
          <tr>
            {columns.map((column) => (
              <th key={column.key} className="px-4 py-3 font-medium">
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={rowKey(row)} className="border-t border-line text-ink">
              {columns.map((column) => (
                <td key={column.key} className="px-4 py-3 align-middle">
                  {column.render(row)}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

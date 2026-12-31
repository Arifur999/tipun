import type { ReactNode } from "react";

interface DataTableProps {
  label: string;
  /** `end` lines numbers up on the right */
  columns: { name: string; end?: boolean }[];
  /** The first cell names the row */
  rows: { id: string; cells: ReactNode[] }[];
}

/**
 * A table on wide screens. On a phone every row becomes a small list with the column names in it, so nothing is cut off.
 * The roles are written out because a table that is not laid out as one loses them in some browsers.
 */
export function DataTable({ label, columns, rows }: DataTableProps) {
  return (
    <table className="tbl tbl-list" role="table" aria-label={label}>
      <thead role="rowgroup">
        <tr role="row">
          {columns.map((column) => (
            <th key={column.name} role="columnheader" scope="col" className={column.end ? "end" : undefined}>
              {column.name}
            </th>
          ))}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {rows.map((row) => (
          <tr key={row.id} role="row">
            {row.cells.map((cell, index) => {
              const column = columns[index];
              if (index === 0)
                return (
                  <th key={column?.name} role="rowheader" scope="row">
                    {cell}
                  </th>
                );
              return (
                <td key={column?.name} role="cell" data-label={column?.name} className={column?.end ? "end" : undefined}>
                  {cell}
                </td>
              );
            })}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

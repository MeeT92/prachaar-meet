"use client";

import { useState } from "react";

type Props = {
  data: any[];
  columns: {
    key?: string;
    accessorKey?: string;
    id?: string;
    title?: string;
    header?: any;
    cell?: any;
  }[];
  onEdit?: (row: any) => void;
  onDelete?: (row: any) => void;
};

export default function CustomDataTable({
  data,
  columns,
  onEdit,
  onDelete,
}: Props) {
  // Search State
  const [search, setSearch] = useState("");

  // Pagination State
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(10);

  // We filter out any column that is meant for action buttons (since we render it manually at the end)
  const displayColumns = columns.filter(
    (col) => col.id !== "actions" && col.accessorKey !== "actions",
  );

  // Search Filter
  const filteredData = data.filter((item) => {
    return Object.values(item)
      .join(" ")
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  // Pagination
  const totalPages = Math.ceil(filteredData.length / limit); // 25clients/10 limit=2.5->3

  const start = (page - 1) * limit; //for ex second page (2-1)*10=10
  const end = start + limit; // 10+10=20

  const currentData = filteredData.slice(start, end);

  // Helper to get column title
  const getColumnTitle = (column: any) => {
    return column.title || column.header || "";
  };

  // Helper to get column key
  const getColumnKey = (column: any, index: number) => {
    return column.key || column.accessorKey || String(index);
  };

  // Helper to render cell value
  const renderCell = (item: any, column: any) => {
    if (column.cell) {
      // Mimic TanStack table's row object for compatibility
      return column.cell({ row: { original: item } });
    }
    const key = column.key || column.accessorKey;
    return String(item[key] ?? "");
  };

  return (
    <div>
      {/* Search + Page Size */}
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:justify-between">
        <input
          type="text"
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="rounded border px-3 py-2"
        />

        <select
          value={limit}
          onChange={(e) => {
            setLimit(Number(e.target.value));
            setPage(1);
          }}
          className="rounded border px-3 py-2"
        >
          <option value={5}>5</option>
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </div>

      {/* Table */}
      <div className="overflow-auto border rounded">
        <table className="w-full border-collapse">
          <thead className="bg-gray-100">
            <tr>
              {displayColumns.map((column, idx) => (
                <th
                  key={getColumnKey(column, idx)}
                  className="border px-4 py-2 text-left"
                >
                  {getColumnTitle(column)}
                </th>
              ))}

              {(onEdit || onDelete) && (
                <th className="border px-4 py-2">Actions</th>
              )}
            </tr>
          </thead>

          <tbody>
            {currentData.length === 0 ? (
              <tr>
                <td
                  colSpan={displayColumns.length + 1}
                  className="text-center py-4"
                >
                  No Data Found
                </td>
              </tr>
            ) : (
              currentData.map((item, index) => (
                <tr key={item.id || index}>
                  {displayColumns.map((column, idx) => (
                    <td
                      key={getColumnKey(column, idx)}
                      className="border px-4 py-2"
                    >
                      {renderCell(item, column)}
                    </td>
                  ))}

                  {(onEdit || onDelete) && (
                    <td className="border px-4 py-2">
                      <div className="flex gap-2">
                        {onEdit && (
                          <button
                            onClick={() => onEdit(item)}
                            className="rounded bg-blue-500 px-3 py-1 text-white"
                          >
                            Edit
                          </button>
                        )}

                        {onDelete && (
                          <button
                            onClick={() => onDelete(item)}
                            className="rounded bg-red-500 px-3 py-1 text-white"
                          >
                            Delete
                          </button>
                        )}
                      </div>
                    </td>
                  )}
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p>
          Page {page} of {totalPages || 1}
        </p>

        <div className="flex gap-2">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="rounded border px-3 py-2 disabled:opacity-50"
          >
            Previous
          </button>

          <button
            disabled={page >= totalPages}
            onClick={() => setPage(page + 1)}
            className="rounded border px-3 py-2 disabled:opacity-50"
          >
            Next
          </button>
        </div>
      </div>
    </div>
  );
}

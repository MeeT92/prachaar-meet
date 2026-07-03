import type { ColumnDef } from "@tanstack/react-table";
import type { Client } from "@/app/types/client";

declare module "@tanstack/react-table" {
  interface TableMeta<TData> {
    onEdit?: (row: TData) => void;
    onDelete?: (row: TData) => void;
  }
}

export const clientColumns: ColumnDef<Client>[] = [
  {
    accessorKey: "id",
    header: "ID",
  },
  {
    accessorKey: "firstName",
    header: "Client Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "company",
    header: "Company",
  },
  {
    accessorKey: "status",
    header: "Status",
    cell: ({ row }) => {
      const status = row.original.status;

      return (
        <span
          className={`rounded-full px-2 py-1 text-xs font-semibold ${
            status === "Active"
              ? "bg-green-100 text-green-700"
              : "bg-gray-100 text-gray-700"
          }`}
        >
          {status}
        </span>
      );
    },
  },
  {
    id: "actions",
    header: "Actions",
    cell: ({ row, table }) => {
      const client = row.original;

      return (
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => table.options.meta?.onEdit?.(client)}
            className="rounded bg-blue-600 px-3 py-1 text-xs font-medium text-white"
          >
            Edit
          </button>
          <button
            type="button"
            onClick={() => table.options.meta?.onDelete?.(client)}
            className="rounded bg-red-600 px-3 py-1 text-xs font-medium text-white"
          >
            Delete
          </button>
        </div>
      );
    },
  },
];

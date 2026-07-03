"use client";

import { useForm } from "react-hook-form";
import type { Client, ClientFormValues } from "@/app/types/client";

type Props = {
  client?: Client | null;
  isSaving?: boolean;
  onSubmit: (values: ClientFormValues) => void;
};

export default function ClientForm({
  client,
  isSaving = false,
  onSubmit,
}: Props) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ClientFormValues>({
    defaultValues: {
      firstName: client?.firstName || "",
      email: client?.email || "",
      company: client?.company || "",
      status: client?.status || "Active",
    },
  });

  const handleFormSubmit = (values: ClientFormValues) => {
    console.log("[ClientForm] submit values", values);
    onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-4">
      <div>
        <h2 className="text-xl font-bold text-gray-900">
          {client ? "Edit Client" : "Add Client"}
        </h2>
        <p className="mt-1 text-sm text-gray-500">
          {client
            ? "Update selected client details."
            : "Create a new client record."}
        </p>
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Client Name
        </label>
        <input
          type="text"
          className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-gray-900"
          placeholder="Enter client name"
          {...register("firstName", { required: "Client name is required" })}
        />
        {errors.firstName && (
          <p className="mt-1 text-sm text-red-600">
            {errors.firstName.message}
          </p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Email
        </label>
        <input
          type="email"
          className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-gray-900"
          placeholder="Enter email"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email",
            },
          })}
        />
        {errors.email && (
          <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Company
        </label>
        <input
          type="text"
          className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-gray-900"
          placeholder="Enter company name"
          {...register("company", { required: "Company is required" })}
        />
        {errors.company && (
          <p className="mt-1 text-sm text-red-600">{errors.company.message}</p>
        )}
      </div>

      <div>
        <label className="mb-1 block text-sm font-medium text-gray-700">
          Status
        </label>
        <select
          className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-gray-900"
          {...register("status")}
        >
          <option value="Active">Active</option>
          <option value="Inactive">Inactive</option>
        </select>
      </div>

      <button
        type="submit"
        className="w-full rounded bg-gray-900 px-4 py-2 font-medium text-white disabled:opacity-60"
        disabled={isSaving}
      >
        {isSaving ? "Saving..." : client ? "Update Client" : "Add Client"}
      </button>
    </form>
  );
}

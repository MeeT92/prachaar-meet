"use client";

import { useState } from "react";
import Modal from "@/app/components/Modal";
import DataTable from "@/app/components/CustomDataTable";
import ClientForm from "@/app/components/forms/ClientForm";
import { clientColumns } from "@/app/constants/clientColumns";
import { useClients } from "@/app/hooks/useClients";
import { useCreateClient } from "@/app/hooks/useCreateClient";
import { useUpdateClient } from "@/app/hooks/useUpdateClient";
import { useDeleteClient } from "@/app/hooks/useDeleteClient";
import type { Client, ClientFormValues } from "@/app/types/client";

export default function ClientsPage() {
  const { data: clients = [], isLoading, isError, error } = useClients(); //data fetch(get api)
  const { mutate: createClient, isPending: isCreating } = useCreateClient();
  const { mutate: updateClient, isPending: isUpdating } = useUpdateClient(); //update(put/patch api)
  const { mutate: deleteClientMutation, isPending: isDeleting } =
    useDeleteClient();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [deleteClient, setDeleteClient] = useState<Client | null>(null);

  const isSaving = isCreating || isUpdating;

  const handleAddClick = () => {
    console.log("[ClientsPage] Add Client clicked");
    setSelectedClient(null);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    console.log("[ClientsPage] closing client form");
    setIsFormOpen(false);
    setSelectedClient(null);
  };

  const handleSubmit = (values: ClientFormValues) => {
    console.log("[ClientsPage] form submitted", {
      mode: selectedClient ? "edit" : "add",
      selectedClient,
      values,
    });

    if (selectedClient) {
      updateClient(
        { id: selectedClient.id, data: values },
        {
          onSuccess: closeForm,
        },
      );
      return;
    }

    createClient(values, {
      onSuccess: closeForm,
    });
  };

  const handleDelete = () => {
    if (!deleteClient) return;

    console.log("[ClientsPage] delete confirmed", deleteClient);

    deleteClientMutation(deleteClient.id, {
      onSuccess: () => setDeleteClient(null),
    });
  };

  return (
    <div>
      <div className="mb-6 flex flex-col justify-between gap-3 rounded-xl bg-white p-5 shadow-sm md:flex-row md:items-center">
        <div>
          <p className="text-sm font-medium text-gray-500">Client Management</p>
          <h1 className="mt-1 text-2xl font-bold text-gray-900">Clients</h1>
        </div>
        <button
          type="button"
          onClick={handleAddClick}
          className="rounded-lg bg-gray-900 px-4 py-2 text-sm font-semibold text-white"
        >
          Add Client
        </button>
      </div>

      <div className="rounded-xl bg-white p-5 shadow-sm">
        {isError ? (
          <p className="text-sm text-red-600">
            Error fetching clients: {(error as Error)?.message}
          </p>
        ) : (
          <DataTable
            data={clients}
            columns={clientColumns}
            onEdit={(client) => {
              console.log("[ClientsPage] edit clicked", client);
              setSelectedClient(client);
              setIsFormOpen(true);
            }}
            onDelete={(client) => {
              console.log("[ClientsPage] delete clicked", client);
              setDeleteClient(client);
            }}
          />
        )}
      </div>

      <Modal isOpen={isFormOpen} onClose={closeForm}>
        <ClientForm
          client={selectedClient}
          isSaving={isSaving}
          onSubmit={handleSubmit}
        />
      </Modal>

      <Modal isOpen={!!deleteClient} onClose={() => setDeleteClient(null)}>
        <div>
          <h2 className="text-xl font-bold text-gray-900">Delete Client</h2>
          <p className="mt-2 text-sm text-gray-600">
            Are you sure you want to delete {deleteClient?.firstName}? This
            action cannot be undone.
          </p>
          <div className="mt-6 flex justify-end gap-3">
            <button
              type="button"
              onClick={() => setDeleteClient(null)}
              className="rounded border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700"
              disabled={isDeleting}
            >
              Cancel
            </button>
            <button
              type="button"
              onClick={handleDelete}
              className="rounded bg-red-600 px-4 py-2 text-sm font-medium text-white disabled:opacity-60"
              disabled={isDeleting}
            >
              {isDeleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

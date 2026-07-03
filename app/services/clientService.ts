import { api } from "@/app/services/api";
import { API_ENDPOINTS } from "@/app/services/apiEndpoints";
import type { Client, ClientFormValues } from "@/app/types/client";
import type { DummyUser, DummyUsersResponse } from "@/app/types/dummyjson";

export const getClients = async (): Promise<Client[]> => {
  console.log("[Client Service] getClients started");

  const response = await api.get<DummyUsersResponse>(API_ENDPOINTS.clients);
  const users = response.data.users || [];

  console.log("[Client Service] raw users received", users);

  const clients: Client[] = users.map((user: DummyUser) => ({
    id: user.id,
    firstName: `${user.firstName} ${user.lastName}`,
    email: user.email,
    company: user.company?.name || "Independent",
    status: user.id % 2 === 0 ? "Active" : "Inactive",
  }));

  console.log("[Client Service] mapped clients", clients);

  return clients;
};

export const createClient = async (data: ClientFormValues): Promise<Client> => {
  console.log("[Client Service] createClient input", data);

  const response = await api.post<DummyUser>("/users/add", {
    firstName: data.firstName.split(" ")[0],
    lastName: data.firstName.split(" ")[1] || "",
    email: data.email,
    company: { name: data.company },
  });

  const user = response.data;
  const client = {
    id: user.id,
    firstName: `${user.firstName} ${user.lastName}`,
    email: user.email,
    company: user.company?.name || "Independent",
    status: data.status,
  };

  console.log("[Client Service] createClient result", client);

  return client;
};

export const updateClient = async ({
  id,
  data,
}: {
  id: number;
  data: ClientFormValues;
}): Promise<Client> => {
  console.log("[Client Service] updateClient input", { id, data });

  const response = await api.put<DummyUser>(`/users/${id}`, {
    firstName: data.firstName.split(" ")[0],
    lastName: data.firstName.split(" ")[1] || "",
    email: data.email,
    company: { name: data.company },
  });

  const user = response.data;
  const client = {
    id: user.id,
    firstName: `${user.firstName} ${user.lastName}`,
    email: user.email,
    company: user.company?.name || "Independent",
    status: data.status,
  };

  console.log("[Client Service] updateClient result", client);

  return client;
};

export const deleteClient = async (id: number): Promise<number> => {
  console.log("[Client Service] deleteClient started", { id });

  await api.delete(`/users/${id}`);

  console.log("[Client Service] deleteClient success", { id });

  return id;
};

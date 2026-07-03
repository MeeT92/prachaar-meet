import { useQuery } from "@tanstack/react-query";
import { getClients } from "@/app/services/clientService";

export const useClients = () => {
  return useQuery({
    queryKey: ["clients"],

    queryFn: async () => {
      console.log("[useClients] fetching clients...");
      const clients = await getClients();
      console.log("[useClients] clients fetched", clients);
      return clients;
    },
  });
};

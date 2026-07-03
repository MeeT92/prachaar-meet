import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { updateClient } from "@/app/services/clientService";

// Updates an existing client and then refreshes the clients list.
export const useUpdateClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateClient,
    onSuccess: (client) => {
      console.log("[useUpdateClient] updated client", client);
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      toast.success("Client updated");
    },
    onError: (error) => {
      console.log("[useUpdateClient] error", error);
    },
  });
};

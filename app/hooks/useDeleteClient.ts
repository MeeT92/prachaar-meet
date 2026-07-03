import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { deleteClient } from "@/app/services/clientService";

export const useDeleteClient = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: deleteClient,
    onSuccess: (deletedClientId) => {
      console.log("[useDeleteClient] deleted client id", deletedClientId);
      queryClient.invalidateQueries({ queryKey: ["clients"] });
      toast.success("Client deleted");
    },
    onError: (error) => {
      console.log("[useDeleteClient] error", error);
    },
  });
};

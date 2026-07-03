import { useMutation } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { getApiErrorMessage } from "@/app/services/apiError";
import {
  loginWithPassword,
  sendLoginOtp,
  verifyLoginOtp,
} from "@/app/services/authService";

export const useLoginWithPassword = () => {
  return useMutation({
    mutationFn: loginWithPassword,
    onSuccess: (token) => {
      console.log("[useLoginWithPassword] success", {
        hasToken: Boolean(token),
      });
    },
    onError: (error) => {
      console.log("[useLoginWithPassword] error", error);
      toast.error(getApiErrorMessage(error, "Login failed"));
    },
  });
};

export const useSendLoginOtp = () => {
  return useMutation({
    mutationFn: sendLoginOtp,
    onSuccess: (data) => {
      console.log("[useSendLoginOtp] success", data);
      toast.success("OTP sent successfully");
    },
    onError: (error) => {
      console.log("[useSendLoginOtp] error", error);
      toast.error(getApiErrorMessage(error, "Failed to send OTP"));
    },
  });
};

export const useVerifyLoginOtp = () => {
  return useMutation({
    mutationFn: verifyLoginOtp,
    onSuccess: (token) => {
      console.log("[useVerifyLoginOtp] success", { hasToken: Boolean(token) });
    },
    onError: (error) => {
      console.log("[useVerifyLoginOtp] error", error);
      toast.error(getApiErrorMessage(error, "OTP verification failed"));
    },
  });
};

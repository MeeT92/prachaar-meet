import axios from "axios";

export const getApiErrorMessage = (error: unknown, fallback: string) => {
  // AxiosError check FIRST — because AxiosError extends Error
  if (axios.isAxiosError(error)) {
    const status = error.response?.status;
    const responseData = error.response?.data as
      | { message?: string; error?: string }
      | string
      | undefined;

    if (typeof responseData === "string") {
      return responseData;
    }

    if (responseData?.message) {
      return responseData.message;
    }

    if (responseData?.error) {
      return responseData.error;
    }

    if (status === 400) {
      return "Invalid request. Please check your input.";
    }

    if (status === 401) {
      return "Invalid credentials or unauthorized request";
    }

    if (status === 404) {
      return "API endpoint not found. Check apiEndpoints.ts";
    }

    if (status === 500) {
      return "Server error. Check backend logs";
    }

    if (error.code === "ERR_NETWORK") {
      return "Cannot connect to API server. Check NEXT_PUBLIC_API_BASE_URL";
    }
  }

  // Generic Error fallback
  if (error instanceof Error && error.message) {
    return error.message;
  }

  return fallback;
};

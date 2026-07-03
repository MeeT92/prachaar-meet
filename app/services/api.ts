import axios from "axios";
import { store } from "@/app/store/store";

const baseURL = process.env.NEXT_PUBLIC_API_URL;

if (!baseURL) {
  throw new Error(
    "❌ NEXT_PUBLIC_API_URL is not defined!\n" +
      ".env.local file banavo ane NEXT_PUBLIC_API_URL set karo.",
  );
}

const getToken = (): string => {
  return store.getState().auth.token || "";
};

export const api = axios.create({
  baseURL,
  headers: { "Content-Type": "application/json" },
});

api.interceptors.request.use((config) => {
  const token = getToken();

  console.log("[API Request]", {
    method: config.method?.toUpperCase(),
    url: config.url,
    baseURL: config.baseURL,
    hasToken: Boolean(token),
    data: config.data,
  });
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => {
    console.log("[API Response]", {
      status: response.status,
      url: response.config.url,
      data: response.data,
    });
    return response;
  },

  (error) => {
    console.log("[API Error]", {
      message: error.message,
      status: error.response?.status,
      url: error.config?.url,
      data: error.response?.data,
    });

    return Promise.reject(error);
  },
);

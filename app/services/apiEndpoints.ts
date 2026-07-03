export const API_ENDPOINTS = {
  auth: {
    login: "auth/login",
    sendOtp: "auth/send-otp",
    verifyOtp: "auth/verify-otp",
  },
  clients: "users",
} as const;

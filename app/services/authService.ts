import { api } from "@/app/services/api";
import { API_ENDPOINTS } from "@/app/services/apiEndpoints";
import { unwrapData } from "@/app/services/response";
import type { LoginType } from "@/app/store/slices/authSlice";

type LoginPayload = {
  identifier: string;
  loginType: LoginType;
  password?: string;
};

type OtpPayload = {
  identifier: string;
  loginType: LoginType;
};

type VerifyOtpPayload = OtpPayload & {
  otp: string;
};

type AuthResponse = {
  token?: string;
  accessToken?: string;
};

const DUMMY_AUTH = {
  email: "admin@prachar.com",
  mobile: "9876543210",
  password: "123456",
  otp: "123456",
};

const isDummyIdentifier = (identifier: string) => {
  return identifier === DUMMY_AUTH.email || identifier === DUMMY_AUTH.mobile;
};

const createDummyToken = (identifier: string) => {
  return `dummy-token-${identifier}`;
};

const getTokenFromResponse = (responseData: unknown): string => {
  const data = unwrapData<AuthResponse>(responseData as AuthResponse);

  return data.token || data.accessToken || "";
};

export const loginWithPassword = async (
  payload: LoginPayload,
): Promise<string> => {
  const cleanIdentifier = (payload.identifier || "").trim();
  const cleanPassword = (payload.password || "").trim();

  console.log("[Auth Service] loginWithPassword payload check", {
    cleanIdentifier,
    cleanPassword,
    isDummy: isDummyIdentifier(cleanIdentifier),
    passwordMatch: cleanPassword === DUMMY_AUTH.password,
  });

  if (
    isDummyIdentifier(cleanIdentifier) &&
    cleanPassword === DUMMY_AUTH.password
  ) {
    console.log("[Auth Service] dummy password login success");
    return createDummyToken(cleanIdentifier);
  }

  const response = await api.post(API_ENDPOINTS.auth.login, payload);
  const token = getTokenFromResponse(response.data);
  console.log("[Auth Service] password login API completed", {
    hasToken: Boolean(token),
  });

  return token;
};

export const sendLoginOtp = async (payload: OtpPayload) => {
  console.log("[Auth Service] sendLoginOtp called", payload);

  if (isDummyIdentifier(payload.identifier)) {
    console.log("[Auth Service] dummy OTP send success");
    return { success: true };
  }

  const response = await api.post(API_ENDPOINTS.auth.sendOtp, payload);
  console.log("[Auth Service] send OTP API completed", response.data);

  return response.data;
};

export const verifyLoginOtp = async (
  payload: VerifyOtpPayload,
): Promise<string> => {
  console.log("[Auth Service] verifyLoginOtp called", {
    identifier: payload.identifier,
    loginType: payload.loginType,
    otpLength: payload.otp.length,
  });

  if (isDummyIdentifier(payload.identifier) && payload.otp === DUMMY_AUTH.otp) {
    console.log("[Auth Service] dummy OTP verification success");
    return createDummyToken(payload.identifier);
  }

  const response = await api.post(API_ENDPOINTS.auth.verifyOtp, payload);
  const token = getTokenFromResponse(response.data);
  console.log("[Auth Service] verify OTP API completed", {
    hasToken: Boolean(token),
  });

  return token;
};

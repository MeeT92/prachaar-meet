import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type LoginType = "email" | "mobile";

type AuthState = {
  token: string;
  identifier: string;
  loginType: LoginType | null;
};

const initialState: AuthState = {
  token: "",
  identifier: "",
  loginType: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    setLoginIdentifier: (
      state,
      action: PayloadAction<{ identifier: string; loginType: LoginType }>,
    ) => {
      console.log("[authSlice] setLoginIdentifier", action.payload);
      state.identifier = action.payload.identifier;
      state.loginType = action.payload.loginType;
    },

    setToken: (state, action: PayloadAction<string>) => {
      console.log("[authSlice] setToken", {
        hasToken: Boolean(action.payload),
      });
      state.token = action.payload;
    },

    clearAuth: (state) => {
      console.log("[authSlice] clearAuth");
      state.token = "";
      state.identifier = "";
      state.loginType = null;
    },
  },
});

export const { setLoginIdentifier, setToken, clearAuth } = authSlice.actions;

export default authSlice.reducer;

import { UseFormRegister, FieldErrors, UseFormSetValue } from "react-hook-form";
import { useState } from "react";
import ForgotPasswordModal from "@/app/(authLayout)/login/components/ForgotPasswordModal";

type LoginFormInputs = {
  email?: string;
  mobile?: string;
  password?: string;
};

type LoginMode = "password" | "otp";

type Tab = "email" | "mobile";

type PasswordInputProps = {
  register: UseFormRegister<LoginFormInputs>;
  errors: FieldErrors<LoginFormInputs>;
  loginMode: LoginMode;
  showPassword: boolean;
  setShowPassword: (value: boolean) => void;
  setValue: UseFormSetValue<LoginFormInputs>;
  passwordValue: string;
  setPasswordValue: (v: string) => void;
  activeTab: Tab;
};

export default function PasswordInput({
  register,
  errors,
  loginMode,
  showPassword,
  setShowPassword,
  setValue,
  passwordValue,
  setPasswordValue,
  activeTab,
}: PasswordInputProps) {
  const [isForgotOpen, setIsForgotOpen] = useState(false);

  if (loginMode !== "password") return null;

  return (
    <div className="relative">
      {/* Password label */}
      <label className="block text-xs font-semibold text-gray-500">
        Password <span className="text-red-500">*</span>
      </label>

      <div className="relative">
        <input
          type={showPassword ? "text" : "password"}
          placeholder="Enter Password"
          value={passwordValue}
          className="w-full border-b border-gray-300 py-2.5 pr-10 text-sm text-gray-900 outline-none transition focus:border-teal-600"
          {...register("password", {
            required: "Password is required",
          })}
          onChange={(e) => {
            const val = e.target.value;
            setPasswordValue(val);
            setValue("password", val, { shouldValidate: true });
          }}
        />

        {/* Show/Hide Password Button — eye icon */}
        <button
          type="button"
          onClick={() => setShowPassword(!showPassword)}
          className="absolute right-2 top-3 text-gray-400 hover:text-gray-600"
          aria-label={showPassword ? "Hide password" : "Show password"}
        >
          {showPassword ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3.98 8.223A10.477 10.477 0 0 0 1.934 12C3.226 16.338 7.244 19.5 12 19.5c.993 0 1.953-.138 2.863-.395M6.228 6.228A10.451 10.451 0 0 1 12 4.5c4.756 0 8.773 3.162 10.065 7.498a10.522 10.522 0 0 1-4.293 5.774M6.228 6.228 3 3m3.228 3.228 3.65 3.65m7.894 7.894L21 21m-3.228-3.228-3.65-3.65m0 0a3 3 0 1 0-4.243-4.243m4.242 4.242L9.88 9.88"
              />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="h-4 w-4"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
              />
            </svg>
          )}
        </button>
      </div>

      {/* Validation error message */}
      {errors.password && (
        <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>
      )}

      {/* Forgot Password link */}
      <div className="mt-3 flex justify-end">
        <button
          type="button"
          onClick={() => setIsForgotOpen(true)}
          className="text-xs font-semibold text-teal-600 hover:underline"
        >
          Forgot password?
        </button>
      </div>

      {/* Forgot Password Modal */}
      <ForgotPasswordModal
        isOpen={isForgotOpen}
        onClose={() => setIsForgotOpen(false)}
        activeTab={activeTab}
      />
    </div>
  );
}


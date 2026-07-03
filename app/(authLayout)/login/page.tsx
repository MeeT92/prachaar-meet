"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { useAppDispatch } from "@/app/store/hook";
import { setLoginIdentifier, setToken } from "@/app/store/slices/authSlice";
import { useLoginWithPassword, useSendLoginOtp } from "@/app/hooks/useAuth";
import LoginTabs from "@/app/(authLayout)/login/components/LoginTabs";
import EmailInput from "@/app/(authLayout)/login/components/EmailInput";
import PasswordInput from "@/app/(authLayout)/login/components/PasswordInput";
import Logo from "@/app/image/Logo.svg";
import Image from "next/image";

type Tab = "email" | "mobile";
type LoginMode = "password" | "otp";
type LoginFormInputs = {
  email?: string;
  mobile?: string;
  password?: string;
};

export default function LoginPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();

  const [activeTab, setActiveTab] = useState<Tab>("email");
  const [loginMode, setLoginMode] = useState<LoginMode>("password");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordValue, setPasswordValue] = useState("");

  const { mutate: loginWithPassword, isPending: isPasswordLoginPending } =
    useLoginWithPassword();
  const { mutate: sendLoginOtp, isPending: isOtpSending } = useSendLoginOtp();

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm<LoginFormInputs>({
    defaultValues: { email: "", mobile: "", password: "" },
    shouldUnregister: true,
  });

  //Helper Functions
  const clearLoginForm = () => {
    reset({ email: "", mobile: "", password: "" });
    setPasswordValue("");
    setShowPassword(false);
  };

  // Tab change handler
  const handleTabChange = (tab: Tab) => {
    if (tab === activeTab) return;
    clearLoginForm();
    setActiveTab(tab);
  };

  const handleModeToggle = () => {
    clearLoginForm();
    setLoginMode((prev) => (prev === "password" ? "otp" : "password"));
  };

  const isSubmitting = isPasswordLoginPending || isOtpSending;

  //Form Submit
  const onSubmit = (data: LoginFormInputs) => {
    const identifier = activeTab === "email" ? data.email : data.mobile;

    if (!identifier) return;

    dispatch(setLoginIdentifier({ identifier, loginType: activeTab }));

    //OTP Mode
    if (loginMode === "otp") {
      sendLoginOtp(
        { identifier, loginType: activeTab },
        {
          onSuccess: () => {
            router.push("/otp");
          },
        },
      );
      return;
    }

    // Password Mode
    loginWithPassword(
      { identifier, loginType: activeTab, password: data.password },
      {
        onSuccess: (token) => {
          dispatch(setToken(token));
          router.push("/dashboard");
        },
      },
    );
  };

  //UI
  return (
    <div className="flex min-h-screen flex-col bg-white text-gray-700 font-sans">
      {/* Header — Logo + Help button */}
      <header className="flex items-center justify-between px-6 py-4 md:px-12">
        <Image src={Logo} alt="Logo" width={150} height={150} />
        <button
          type="button"
          onClick={() => alert("Help section")}
          className="flex items-center gap-1 rounded border border-teal-600 px-3 py-1.5 text-sm font-semibold text-teal-600 hover:bg-teal-50"
        >
          Help
          <span className="rounded-full bg-teal-600 px-1.5 py-0.2 text-xs text-white">
            ?
          </span>
        </button>
      </header>

      {/* Main Form */}
      <main className="flex flex-1 flex-col items-center justify-center px-4 py-8">
        <div className="w-full max-w-md">
          {/* Title */}
          <h1 className="text-3xl font-medium text-gray-900">
            Login to your Account
          </h1>
          <p className="mt-2 text-sm text-gray-500">
            See what is going on with your business
          </p>

          {/* Email / Mobile Tabs — separate component */}
          <LoginTabs activeTab={activeTab} onTabChange={handleTabChange} />

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="mt-8 space-y-6">
            {/* Email / Mobile Input — separate component */}
            <EmailInput
              register={register}
              errors={errors}
              activeTab={activeTab}
              setValue={setValue}
            />

            {/* Password Input — separate component */}
            <PasswordInput
              register={register}
              errors={errors}
              loginMode={loginMode}
              showPassword={showPassword}
              setShowPassword={setShowPassword}
              setValue={setValue}
              passwordValue={passwordValue}
              setPasswordValue={setPasswordValue}
              activeTab={activeTab}
            />

            {/* Action Buttons */}
            <div className="space-y-4 pt-4">
              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full rounded bg-[#3c8c82] py-2.5 text-sm font-semibold text-white transition hover:bg-[#32756d] disabled:opacity-60"
              >
                {isSubmitting ? "PLEASE WAIT..." : "LOGIN"}
              </button>

              {/* Toggle OTP / Password mode */}
              <button
                type="button"
                onClick={handleModeToggle}
                className="w-full rounded border border-[#3c8c82] py-2.5 text-sm font-semibold text-[#3c8c82] transition hover:bg-teal-50"
              >
                {loginMode === "password"
                  ? "LOGIN WITH OTP"
                  : "LOGIN WITH PASSWORD"}
              </button>
            </div>
          </form>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-6 text-center text-xs text-gray-400">
        Copyright © 2026 Prachaar. All rights reserved.
      </footer>
    </div>
  );
}

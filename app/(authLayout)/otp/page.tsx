"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { setToken } from "@/app/store/slices/authSlice";
import { useAppDispatch, useAppSelector } from "@/app/store/hook";
import { useVerifyLoginOtp } from "@/app/hooks/useAuth";

type OtpForm = {
  otp: string;
};

export default function OtpPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const identifier = useAppSelector((state) => state.auth.identifier);
  const loginType = useAppSelector((state) => state.auth.loginType);
  const { mutate: verifyLoginOtp, isPending } = useVerifyLoginOtp();
  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<OtpForm>();

  useEffect(() => {
    console.log("[OtpPage] loaded", { identifier, loginType });

    if (!identifier || !loginType) {
      console.log(
        "[OtpPage] identifier/loginType missing, redirecting to /login",
      );
      router.push("/login");
    }
  }, [identifier, loginType, router]);

  const onSubmit = (data: OtpForm) => {
    console.log("[OtpPage] submit clicked", {
      identifier,
      loginType,
      otpLength: data.otp.length,
    });

    if (!identifier || !loginType) {
      console.log("[OtpPage] submit stopped: identifier/loginType missing");
      return;
    }

    verifyLoginOtp(
      {
        identifier,
        loginType,
        otp: data.otp,
      },
      {
        onSuccess: (token) => {
          console.log("[OtpPage] OTP verify success", {
            hasToken: Boolean(token),
          });

          if (!token) {
            console.log("[OtpPage] token missing in OTP response");
            setError("otp", {
              type: "manual",
              message: "Token missing in verify OTP response",
            });
            return;
          }

          dispatch(setToken(token));
          console.log("[OtpPage] redirecting to /dashboard");
          router.push("/dashboard");
        },
      },
    );
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full max-w-sm rounded-lg bg-white p-6 shadow"
      >
        <h1 className="mb-2 text-2xl font-bold text-gray-900">Verify OTP</h1>
        <p className="mb-6 text-sm text-gray-600">
          We sent an OTP to your {loginType || "account"}:
          <span className="font-medium">{identifier}</span>.
        </p>

        <label className="mb-2 block text-sm font-medium text-gray-700">
          OTP
        </label>
        <input
          type="text"
          className="w-full rounded border border-gray-300 px-3 py-2 text-gray-900 outline-none focus:border-gray-900"
          placeholder="Enter OTP"
          {...register("otp", {
            required: "OTP is required",
            minLength: {
              value: 6,
              message: "OTP must be 6 digits",
            },
          })}
        />
        {errors.otp && (
          <p className="mt-2 text-sm text-red-600">{errors.otp.message}</p>
        )}

        <button
          type="submit"
          className="mt-6 w-full rounded bg-gray-900 px-4 py-2 font-medium text-white disabled:opacity-60"
          disabled={isPending}
        >
          {isPending ? "Verifying..." : "Verify OTP"}
        </button>
      </form>
    </div>
  );
}

"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import { useForm } from "react-hook-form";

type Tab = "email" | "mobile";

type ForgotPasswordModalProps = {
  isOpen: boolean;
  onClose: () => void;
  activeTab: Tab;
};

type ForgotFormValues = {
  value: string;
};

export default function ForgotPasswordModal({
  isOpen,
  onClose,
  activeTab,
}: ForgotPasswordModalProps) {
  const [tab, setTab] = useState<Tab>(activeTab);
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const isEmail = tab === "email";
  const label = isEmail ? "Email Address" : "Mobile Number";
  const placeholder = isEmail ? "Enter your email" : "Enter your mobile number";

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<ForgotFormValues>({ defaultValues: { value: "" } });

  useEffect(() => {
    reset({ value: "" });
  }, [tab, reset]);

  const submittedValue = watch("value");

  if (!isOpen) return null;

  const handleClose = () => {
    reset({ value: "" });
    setSubmitted(false);
    setIsLoading(false);
    setTab(activeTab);
    onClose();
  };

  const handleTabSwitch = (newTab: Tab) => {
    setTab(newTab);
  };

  const onSubmit = async () => {
    setIsLoading(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsLoading(false);
    setSubmitted(true);
  };

  return createPortal(
    // Backdrop
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm"
      onClick={handleClose}
    >
      {/* Modal Box */}
      <div
        className="relative w-full max-w-md rounded-2xl bg-white p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={handleClose}
          className="absolute right-4 top-4 text-gray-400 hover:text-gray-600 transition"
          aria-label="Close modal"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={2}
            stroke="currentColor"
            className="h-5 w-5"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        {!submitted ? (
          <>
            {/* Icon */}
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-teal-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="#3c8c82"
                className="h-6 w-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M16.5 10.5V6.75a4.5 4.5 0 1 0-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 0 0 2.25-2.25v-6.75a2.25 2.25 0 0 0-2.25-2.25H6.75a2.25 2.25 0 0 0-2.25 2.25v6.75a2.25 2.25 0 0 0 2.25 2.25Z"
                />
              </svg>
            </div>

            {/* Title */}
            <h2 className="text-xl font-semibold text-gray-900">
              Forgot Password?
            </h2>
            <p className="mt-1.5 text-sm text-gray-500">
              Enter your registered{" "}
              <span className="font-medium text-gray-700">
                {isEmail ? "email address" : "mobile number"}
              </span>
              . We&apos;ll send you a {isEmail ? "reset link" : "OTP"} to reset
              your password.
            </p>

            {/* Tab switcher */}
            <div className="mt-4 flex gap-2">
              <button
                type="button"
                onClick={() => handleTabSwitch("email")}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  isEmail
                    ? "bg-teal-100 text-teal-700"
                    : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                }`}
              >
                Email
              </button>
              <button
                type="button"
                onClick={() => handleTabSwitch("mobile")}
                className={`rounded-full px-3 py-1 text-xs font-semibold transition ${
                  !isEmail
                    ? "bg-teal-100 text-teal-700"
                    : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                }`}
              >
                Mobile
              </button>
            </div>

            {/* Form */}
            <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-gray-500">
                  {label} <span className="text-red-500">*</span>
                </label>
                <input
                  type={isEmail ? "email" : "tel"}
                  placeholder={placeholder}
                  maxLength={isEmail ? undefined : 10}
                  className="mt-1 w-full border-b border-gray-300 py-2.5 text-sm text-gray-900 outline-none transition focus:border-teal-600"
                  {...register("value", {
                    required: `${label} is required`,
                    ...(isEmail
                      ? {
                          pattern: {
                            value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                            message: "Please enter a valid email address",
                          },
                        }
                      : {
                          pattern: {
                            value: /^[0-9]{10}$/,
                            message:
                              "Please enter a valid 10-digit mobile number",
                          },
                        }),
                  })}
                />
                {errors.value && (
                  <p className="mt-1 text-xs text-red-500">
                    {errors.value.message}
                  </p>
                )}
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={handleClose}
                  className="flex-1 rounded border border-gray-300 py-2.5 text-sm font-semibold text-gray-600 hover:bg-gray-50 transition"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isLoading}
                  className="flex-1 rounded bg-[#3c8c82] py-2.5 text-sm font-semibold text-white transition hover:bg-[#32756d] disabled:opacity-60"
                >
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg
                        className="h-4 w-4 animate-spin"
                        viewBox="0 0 24 24"
                        fill="none"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v8H4z"
                        />
                      </svg>
                      Sending...
                    </span>
                  ) : isEmail ? (
                    "Send Reset Link"
                  ) : (
                    "Send OTP"
                  )}
                </button>
              </div>
            </form>
          </>
        ) : (
          /* Success State */
          <div className="flex flex-col items-center text-center">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-50">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="#16a34a"
                className="h-7 w-7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z"
                />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900">
              {isEmail ? "Check your email!" : "OTP Sent!"}
            </h2>
            <p className="mt-2 text-sm text-gray-500">
              {isEmail
                ? "We've sent a password reset link to"
                : "We've sent an OTP to"}
            </p>
            <p className="mt-1 text-sm font-semibold text-teal-700">
              {submittedValue}
            </p>
            <p className="mt-3 text-xs text-gray-400">
              Didn&apos;t receive it?{" "}
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="text-teal-600 underline hover:text-teal-800"
              >
                Try again
              </button>
            </p>
            <button
              type="button"
              onClick={handleClose}
              className="mt-6 w-full rounded bg-[#3c8c82] py-2.5 text-sm font-semibold text-white hover:bg-[#32756d] transition"
            >
              Done
            </button>
          </div>
        )}
      </div>
    </div>,
    document.body,
  );
}

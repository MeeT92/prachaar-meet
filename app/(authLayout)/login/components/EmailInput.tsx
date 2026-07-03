import { UseFormRegister, FieldErrors, UseFormSetValue } from "react-hook-form";

type LoginFormInputs = {
  email?: string;
  mobile?: string;
  password?: string;
};

type Tab = "email" | "mobile";

type EmailInputProps = {
  register: UseFormRegister<LoginFormInputs>;
  errors: FieldErrors<LoginFormInputs>;
  activeTab: Tab;
  setValue: UseFormSetValue<LoginFormInputs>;
};

export default function EmailInput({
  register,
  errors,
  activeTab,
  setValue,
}: EmailInputProps) {
  if (activeTab === "email") {
    return (
      <div className="relative">
        {/* Email label */}
        <label className="block text-xs font-semibold text-gray-500">
          Email <span className="text-red-500">*</span>
        </label>

        {/* Email input field */}
        <input
          type="email"
          placeholder="Enter Email Id"
          className="w-full border-b border-gray-300 py-2.5 text-sm text-gray-900 outline-none transition focus:border-teal-600"
          {...register("email", {
            required: "Email is required",
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: "Enter a valid email id",
            },
          })}
        />

        {/* Validation error message */}
        {errors.email && (
          <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>
        )}
      </div>
    );
  }

  return (
    <div className="relative">
      {/* Mobile label */}
      <label className="block text-xs font-semibold text-gray-500">
        Mobile No. <span className="text-red-500">*</span>
      </label>

      {/* Mobile input field */}
      <input
        type="tel"
        inputMode="numeric"
        maxLength={10}
        placeholder="Enter Mobile No."
        className="w-full border-b border-gray-300 py-2.5 text-sm text-gray-900 outline-none transition focus:border-teal-600"
        {...register("mobile", {
          required: "Mobile No. is required",
          minLength: {
            value: 10,
            message: "Mobile No. must be exactly 10 digits",
          },
          maxLength: {
            value: 10,
            message: "Mobile No. must be exactly 10 digits",
          },
          pattern: {
            value: /^[0-9]{10}$/,
            message: "Mobile No. must contain only 10 digits",
          },
          onChange: (e) => {
            const digitsOnly = e.target.value.replace(/\D/g, "").slice(0, 10);
            setValue("mobile", digitsOnly, { shouldValidate: true });
          },
        })}
      />

      {/* Validation error message */}
      {errors.mobile && (
        <p className="mt-1 text-xs text-red-600">{errors.mobile.message}</p>
      )}
    </div>
  );
}

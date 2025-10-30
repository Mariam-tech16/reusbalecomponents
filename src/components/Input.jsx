// src/components/Input.jsx
import React from "react";

const Input = ({
  label,
  type = "text",
  placeholder,
  value,
  onChange,
  error,
  success,
  required,
  disabled,
}) => {
  const baseStyles =
    "w-full border rounded-lg px-4 py-2 focus:outline-none transition duration-200";
  const stateStyles = error
    ? "border-red-500 focus:ring-red-400"
    : success
    ? "border-green-500 focus:ring-green-400"
    : "border-gray-300 focus:ring-blue-400";

  return (
    <div className="flex flex-col space-y-1">
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
          {required && <span className="text-red-500 ml-1">*</span>}
        </label>
      )}
      <input
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        disabled={disabled}
        className={`${baseStyles} ${stateStyles} ${
          disabled && "bg-gray-100 cursor-not-allowed"
        }`}
      />
      {error && <p className="text-sm text-red-600">{error}</p>}
      {success && <p className="text-sm text-green-600">{success}</p>}
    </div>
  );
};

export default Input;

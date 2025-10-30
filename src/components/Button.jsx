// src/components/Button.jsx
import React from "react";
import { Loader2 } from "lucide-react";

const Button = ({
  children,
  type = "button",
  variant = "primary", // "primary" | "secondary" | "danger"
  size = "md", // "sm" | "md" | "lg"
  icon: Icon,
  loading = false,
  onClick,
  disabled,
}) => {
  const baseStyles =
    "inline-flex items-center justify-center font-semibold rounded-lg transition-colors duration-200 focus:outline-none";

  const sizes = {
    sm: "px-3 py-1.5 text-sm",
    md: "px-4 py-2 text-base",
    lg: "px-6 py-3 text-lg",
  };

  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700 text-white",
    secondary: "bg-gray-200 hover:bg-gray-300 text-gray-900",
    danger: "bg-red-600 hover:bg-red-700 text-white",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${sizes[size]} ${variants[variant]} ${
        (disabled || loading) && "opacity-60 cursor-not-allowed"
      }`}
    >
      {loading ? (
        <Loader2 className="w-5 h-5 mr-2 animate-spin" />
      ) : (
        Icon && <Icon className="w-5 h-5 mr-2" />
      )}
      {children}
    </button>
  );
};

export default Button;

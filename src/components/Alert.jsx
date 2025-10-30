// src/components/Alert.jsx
import React from "react";
import { CheckCircle, AlertTriangle, Info } from "lucide-react";

const Alert = ({ type = "info", message }) => {
  const variants = {
    success: {
      icon: <CheckCircle className="text-green-600 w-5 h-5" />,
      bg: "bg-green-100 text-green-800",
    },
    error: {
      icon: <AlertTriangle className="text-red-600 w-5 h-5" />,
      bg: "bg-red-100 text-red-800",
    },
    info: {
      icon: <Info className="text-blue-600 w-5 h-5" />,
      bg: "bg-blue-100 text-blue-800",
    },
  };

  const { icon, bg } = variants[type];

  return (
    <div className={`flex items-center gap-2 p-3 rounded-md ${bg}`}>
      {icon}
      <span>{message}</span>
    </div>
  );
};

export default Alert;

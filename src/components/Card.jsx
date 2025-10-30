// src/components/Card.jsx
import React from "react";

const Card = ({ image, title, subtitle, children }) => {
  return (
    <div className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition duration-300">
      {image && (
        <img src={image} alt={title} className="w-full h-48 object-cover" />
      )}
      <div className="p-4">
        {title && <h3 className="text-lg font-semibold text-gray-900">{title}</h3>}
        {subtitle && <p className="text-sm text-gray-500 mb-2">{subtitle}</p>}
        {children && <div className="mt-2">{children}</div>}
      </div>
    </div>
  );
};

export default Card;

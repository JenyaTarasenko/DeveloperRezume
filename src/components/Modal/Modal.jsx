import React from "react";

export default function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null; // Не показываем, если закрыт

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-50">
      <div className="bg-white rounded-lg shadow-lg w-11/12 max-w-md p-6 relative">
        <button
          onClick={onClose}
          className="absolute top-3 right-3  hover:text-gray-700 text-white"
        >
          ✕
        </button>
        {title && <h2 className="text-xl font-semibold mb-4 text-white">{title}</h2>}
        <div>{children}</div>
      </div>
    </div>
  );
}

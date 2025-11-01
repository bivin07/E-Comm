import React from "react";

function Input({
  label,           // Label text above the input
  type = "text",   // Type: text, email, password, etc.
  value,           // Controlled value
  onChange,        // Change handler
  placeholder = "",// Placeholder text
  name,            // Input name (optional)
  error,           // Optional error message
  className = ""   // For extra styling
}) {
  return (
    <div className={`flex flex-col space-y-1 ${className}`}>
      {/* Label */}
      {label && (
        <label className="text-sm font-medium text-gray-700">
          {label}
        </label>
      )}

      {/* Input field */}
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border rounded-lg px-3 py-2 focus:ring-2 focus:ring-sky-300 focus:outline-none"
      />

      {/* Error message */}
      {error && (
        <p className="text-sm text-red-600">{error}</p>
      )}
    </div>
  );
}

export default Input;

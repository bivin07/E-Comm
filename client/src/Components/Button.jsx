function Button({
  children,
  onClick,
  type = "button",
  variant = "primary",
  className = "",
  disabled = false,
  isActive = false, // 🔹 new prop
}) {
  const baseStyles = "rounded-md font-medium focus:outline-none transition";

  const variants = {
    primary: "w-full bg-sky-600 text-white py-2 hover:bg-sky-700",
    text: "bg-transparent text-sky-600 hover:underline p-0 w-auto",
    tab: "w-1/2 py-2 text-center font-medium border-b-2", // 🔹 new style
  };

  // 🔹 active / inactive tab styling logic
  const tabStyles = isActive
    ? "border-sky-600 text-sky-600"
    : "border-transparent text-gray-500";

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`${baseStyles} ${variants[variant]} ${
        variant === "tab" ? tabStyles : ""
      } ${className}`}
    >
      {children}
    </button>
  );
}

export default Button;

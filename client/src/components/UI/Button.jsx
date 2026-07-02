export default function Button({
  children,
  type = "button",
  onClick,
  className = "",
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      className={`px-6 py-3 rounded-xl bg-purple-600 hover:bg-purple-700 transition ${className}`}
    >
      {children}
    </button>
  );
}
export default function DashboardCard({ children, className = "" }) {
  return (
    <div
      className={`
        rounded-3xl
        border
        border-cyan-500/20
        bg-[#0B1220]
        p-6
        shadow-lg
        transition-all
        duration-300
        hover:-translate-y-1
        hover:border-cyan-400/40
        hover:shadow-cyan-500/10
        ${className}
      `}
    >
      {children}
    </div>
  );
}
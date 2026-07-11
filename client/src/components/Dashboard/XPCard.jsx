export default function XPCard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-6">
      <h2 className="text-xl font-semibold text-white">
        Experience Points
      </h2>

      <p className="mt-4 text-5xl font-bold text-cyan-400">
        {user?.xp || 0}
      </p>

      <p className="mt-2 text-slate-400">
        Level {user?.level || 1}
      </p>
    </div>
  );
}
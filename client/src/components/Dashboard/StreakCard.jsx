export default function StreakCard() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-6">
      <h2 className="text-xl font-semibold text-white">
        Current Streak
      </h2>

      <p className="mt-4 text-5xl font-bold text-orange-400">
        {user?.streak || 0}
      </p>

      <p className="mt-2 text-slate-400">
        Days in a row 🔥
      </p>
    </div>
  );
}
export default function WelcomeBanner() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-8">
      <h1 className="text-4xl font-bold text-white">
        Welcome back, {user?.username || "Coder"} 👋
      </h1>

      <p className="mt-3 text-slate-400">
        Ready to conquer today's coding challenges?
      </p>
    </div>
  );
}
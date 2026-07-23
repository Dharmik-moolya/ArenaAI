import { useNavigate } from "react-router-dom";

import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function Arena() {
  const navigate = useNavigate();

  const arenas = [
    {
      title: "Coding Arena",
      description:
        "Solve coding problems and improve algorithms, DSA and logic building.",
      route: "/coding-arena",
      color: "cyan",
      icon: "💻",
    },

    {
      title: "Debugging Arena",
      description:
        "Find bugs, fix code and improve debugging skills.",
      route: "/debugging-arena",
      color: "orange",
      icon: "🐞",
    },

    {
      title: "Security Arena",
      description:
        "Solve cybersecurity and secure coding challenges.",
      route: "/security-arena",
      color: "green",
      icon: "🔒",
    },
  ];

  return (
    <div className="flex min-h-screen bg-[#05070A]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavbar />

        <main className="flex-1 p-8">

          <div className="mb-10">
            <h1 className="text-5xl font-black text-white">
              DevArena
            </h1>

            <p className="mt-3 text-slate-400 text-lg">
              Choose your battlefield and start climbing the leaderboard.
            </p>
          </div>

          <div className="grid gap-8 md:grid-cols-3">

            {arenas.map((arena) => (
              <div
                key={arena.title}
                className="rounded-3xl border border-white/10 bg-[#0B1220] p-8 hover:border-cyan-500/40 transition-all duration-300"
              >
                <div className="text-6xl">
                  {arena.icon}
                </div>

                <h2 className="mt-6 text-3xl font-black text-white">
                  {arena.title}
                </h2>

                <p className="mt-4 text-slate-400">
                  {arena.description}
                </p>

                <button
                  onClick={() =>
                    navigate(arena.route)
                  }
                  className="mt-8 w-full rounded-xl bg-cyan-400 py-3 font-bold text-black hover:bg-cyan-300 transition"
                >
                  Enter Arena →
                </button>
              </div>
            ))}

          </div>

        </main>
      </div>
    </div>
  );
}
import { useNavigate } from "react-router-dom";
import {
  Code2,
  Bug,
  Shield,
} from "lucide-react";

export default function ArenaLayout() {
  const navigate = useNavigate();

  const arenas = [
    {
      title: "Coding Arena",
      description:
        "Solve algorithms, data structures, and programming challenges to earn XP.",
      icon: Code2,
      color: "green",
      route: "/arena/coding",
    },
    {
      title: "Debugging Arena",
      description:
        "Find bugs, fix broken code, and sharpen your debugging skills.",
      icon: Bug,
      color: "orange",
      route: "/arena/debugging",
    },
    {
      title: "Security Arena",
      description:
        "Learn about vulnerabilities, security concepts, and defensive coding.",
      icon: Shield,
      color: "red",
      route: "/arena/security",
    },
  ];

  return (
    <div>
      <h1 className="mb-2 text-4xl font-black text-white">
        Choose Your Arena
      </h1>

      <p className="mb-10 text-slate-400">
        Select a game mode and start earning XP.
      </p>

      <div className="grid gap-8 lg:grid-cols-3">
        {arenas.map((arena) => {
          const Icon = arena.icon;

          return (
            <div
              key={arena.title}
              className="rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-8 transition hover:scale-105 hover:border-cyan-400"
            >
              <div className="mb-6 inline-flex rounded-2xl bg-white/5 p-5">
                <Icon size={40} className="text-cyan-400" />
              </div>

              <h2 className="text-2xl font-black text-white">
                {arena.title}
              </h2>

              <p className="mt-4 text-slate-400">
                {arena.description}
              </p>

              <button
                onClick={() => navigate(arena.route)}
                className="mt-8 w-full rounded-xl bg-cyan-400 py-3 font-semibold text-black transition hover:bg-cyan-300"
              >
                Enter Arena →
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
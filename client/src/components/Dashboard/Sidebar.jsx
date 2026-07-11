import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Code2,
  BrainCircuit,
  Trophy,
  User,
  Settings,
  Cpu,
} from "lucide-react";

const menuItems = [
  {
    name: "Dashboard",
    icon: LayoutDashboard,
    path: "/dashboard",
  },
  {
    name: "Arena",
    icon: Code2,
    path: "/arena",
  },
  {
    name: "Doubt Desk",
    icon: BrainCircuit,
    path: "/doubt-desk",
  },
  {
    name: "Leaderboard",
    icon: Trophy,
    path: "/leaderboard",
  },
  {
    name: "Profile",
    icon: User,
    path: "/profile",
  },
  {
    name: "Settings",
    icon: Settings,
    path: "/settings",
  },
];

export default function Sidebar() {
  const user = JSON.parse(localStorage.getItem("user"));

  return (
    <aside className="flex h-screen w-72 flex-col border-r border-cyan-500/10 bg-[#070B12]">

      <div className="border-b border-cyan-500/10 p-6">

        <div className="flex items-center gap-3">

          <div className="rounded-xl bg-cyan-400 p-3">
            <Cpu className="text-black" />
          </div>

          <div>

            <h1 className="text-2xl font-black text-cyan-400">
              DevArena
            </h1>

            <p className="text-xs text-slate-500">
              Coding Battle Platform
            </p>

          </div>

        </div>

      </div>

      <nav className="flex-1 p-4">

        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `mb-2 flex items-center gap-3 rounded-xl px-4 py-3 transition ${
                  isActive
                    ? "bg-cyan-400/10 text-cyan-400"
                    : "text-slate-400 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              <Icon size={20} />
              {item.name}
            </NavLink>
          );
        })}

      </nav>

      <div className="border-t border-cyan-500/10 p-6">

        <div className="rounded-2xl bg-white/5 p-4">

          <h3 className="font-semibold text-white">
            {user?.username || "Developer"}
          </h3>

          <p className="text-sm text-slate-400">
            Level {user?.level || 1} Developer
          </p>

        </div>

      </div>

    </aside>
  );
}
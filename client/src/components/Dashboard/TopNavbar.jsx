import { Search, Bell } from "lucide-react";
import { useState } from "react";

export default function TopNavbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const username = user?.username || "Developer";
  const level = user?.level || 1;
  const avatarLetter = username.charAt(0).toUpperCase();

  const [showNotifications, setShowNotifications] = useState(false);

  const notifications = [
    "Welcome to Arena AI 🚀",
    "Complete your first challenge for +20 XP",
    `You are currently Level ${level}`,
  ];

  return (
    <header className="flex items-center justify-between border-b border-cyan-500/10 bg-[#070B12] px-8 py-5">

      <div className="relative w-96">

        <Search
          size={18}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500"
        />

        <input
          type="text"
          placeholder="Search challenges..."
          className="w-full rounded-xl border border-cyan-500/10 bg-[#0B1220] py-3 pl-12 pr-4 text-white outline-none transition focus:border-cyan-400"
        />

      </div>

      <div className="flex items-center gap-6">

        <div className="relative">

          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative rounded-xl bg-[#0B1220] p-3 transition hover:bg-cyan-500/10"
          >
            <Bell className="text-slate-300" />

            {notifications.length > 0 && (
              <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500"></span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 top-16 z-50 w-80 rounded-2xl border border-cyan-500/10 bg-[#0B1220] p-4 shadow-2xl">

              <h3 className="mb-4 text-lg font-bold text-white">
                Notifications
              </h3>

              <div className="space-y-3">

                {notifications.map((notification, index) => (
                  <div
                    key={index}
                    className="rounded-xl bg-white/5 p-3 text-sm text-slate-300"
                  >
                    {notification}
                  </div>
                ))}

              </div>

            </div>
          )}

        </div>

        <div className="flex items-center gap-3">

          <div className="flex h-11 w-11 items-center justify-center rounded-full bg-cyan-400 font-bold text-black">
            {avatarLetter}
          </div>

          <div>

            <h3 className="font-semibold text-white">
              {username}
            </h3>

            <p className="text-sm text-slate-400">
              Level {level}
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}
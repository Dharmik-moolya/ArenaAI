import { useEffect, useState } from "react";

import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function Leaderboard() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch(
      "http://localhost:5000/api/users/leaderboard"
    )
      .then((res) => res.json())
      .then((data) => {
        if (data.success) {
          setUsers(data.users);
        }
      })
      .catch((error) =>
        console.log(error)
      );
  }, []);

  return (
    <div className="flex min-h-screen bg-[#05070A]">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <TopNavbar />

        <main className="p-8">

          <h1 className="mb-8 text-5xl font-black text-white">
            Leaderboard 🏆
          </h1>

          <div className="space-y-4">

            {users.map(
              (user, index) => (
                <div
                  key={user._id}
                  className="flex items-center justify-between rounded-3xl bg-[#0B1220] p-6"
                >
                  <div className="flex items-center gap-6">

                    <div className="text-3xl font-black text-yellow-400">
                      #{index + 1}
                    </div>

                    <div>
                      <h2 className="text-2xl font-bold text-white">
                        {user.username}
                      </h2>

                      <p className="text-slate-400">
                        Level {user.level}
                      </p>
                    </div>

                  </div>

                  <div className="text-right">

                    <p className="text-2xl font-bold text-cyan-400">
                      {user.xp} XP
                    </p>

                    <p className="text-slate-400">
                      🔥 {user.streak} Day Streak
                    </p>

                  </div>

                </div>
              )
            )}

          </div>

        </main>

      </div>

    </div>
  );
}
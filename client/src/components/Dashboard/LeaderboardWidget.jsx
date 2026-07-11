import { useEffect, useState } from "react";
import { Trophy } from "lucide-react";

export default function LeaderboardWidget() {
  const [leaders, setLeaders] = useState([]);
  const currentUser = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    fetchLeaderboard();
  }, []);

  const fetchLeaderboard = async () => {
    try {
      const response = await fetch(
        "http://localhost:5000/api/users/leaderboard"
      );

      const data = await response.json();

      if (data.success) {
        setLeaders(data.users);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="rounded-3xl border border-yellow-500/20 bg-[#0B1220] p-6">

      <div className="mb-6 flex items-center gap-3">
        <Trophy className="text-yellow-400" />

        <h2 className="text-2xl font-black text-white">
          Leaderboard
        </h2>
      </div>

      <div className="space-y-4">

        {leaders.length === 0 ? (
          <div className="rounded-xl bg-white/5 p-4 text-center text-slate-400">
            No players yet.
          </div>
        ) : (
          leaders.map((user, index) => (
            <div
              key={user._id || index}
              className={`flex items-center justify-between rounded-xl p-4 ${
                currentUser?.username === user.username
                  ? "bg-cyan-500/10 border border-cyan-400/30"
                  : "bg-white/5"
              }`}
            >
              <div className="flex items-center gap-4">

                <span className="font-bold text-yellow-400">
                  #{index + 1}
                </span>

                <div>
                  <p className="font-semibold text-white">
                    {user.username}
                  </p>

                  <p className="text-sm text-slate-400">
                    Level {user.level}
                  </p>
                </div>

              </div>

              <span className="font-bold text-cyan-400">
                {user.xp} XP
              </span>
            </div>
          ))
        )}

      </div>

    </div>
  );
}
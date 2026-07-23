import { useEffect, useState } from "react";
import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function Leaderboard() {
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);
  const [arena, setArena] = useState("global");

  const fetchLeaderboard = async (
    selectedArena = "global"
  ) => {
    try {
      setLoading(true);

      let url =
        "http://localhost:5000/api/leaderboard";

      if (selectedArena !== "global") {
        url = `http://localhost:5000/api/leaderboard/${selectedArena}`;
      }

      const response = await fetch(url);

      const data = await response.json();

      if (data.success) {
        setLeaderboard(
          data.leaderboard
        );
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchLeaderboard(arena);
  }, [arena]);

  return (
    <div className="flex min-h-screen bg-[#05070A]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavbar />

        <main className="flex-1 p-8">

          <div className="mb-8 flex items-center justify-between">

            <h1 className="text-5xl font-black text-white">
              Leaderboard
            </h1>

            <select
              value={arena}
              onChange={(e) =>
                setArena(e.target.value)
              }
              className="rounded-xl bg-[#0B1220] p-3 text-white outline-none"
            >
              <option value="global">
                Global
              </option>

              <option value="coding">
                Coding
              </option>

              <option value="debugging">
                Debugging
              </option>

              <option value="security">
                Security
              </option>

            </select>

          </div>

          <div className="overflow-hidden rounded-3xl border border-white/10 bg-[#0B1220]">

            <div className="grid grid-cols-6 border-b border-white/10 p-5 font-bold text-slate-400">
              <div>Rank</div>
              <div>Username</div>
              <div>XP</div>
              <div>Level</div>
              <div>Rating</div>
              <div>Streak</div>
            </div>

            {loading ? (
              <div className="p-10 text-center text-white">
                Loading Leaderboard...
              </div>
            ) : (
              leaderboard.map(
                (user, index) => (
                  <div
                    key={user._id}
                    className="grid grid-cols-6 border-b border-white/5 p-5 text-white"
                  >
                    <div>
                      #{index + 1}
                    </div>

                    <div>
                      {user.username}
                    </div>

                    <div>
                      {user.xp}
                    </div>

                    <div>
                      Lv.{user.level}
                    </div>

                    <div>
                      {user.hiddenRating}
                    </div>

                    <div>
                      🔥 {user.currentStreak}
                    </div>
                  </div>
                )
              )
            )}

          </div>

        </main>

      </div>

    </div>
  );
}
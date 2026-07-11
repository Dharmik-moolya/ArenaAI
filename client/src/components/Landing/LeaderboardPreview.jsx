import { Link } from "react-router-dom";

const leaders = [
  {
    rank: 1,
    name: "Alex",
    xp: "12,450 XP",
    badge: "🥇",
  },
  {
    rank: 2,
    name: "Sophia",
    xp: "11,980 XP",
    badge: "🥈",
  },
  {
    rank: 3,
    name: "Dharmik",
    xp: "11,250 XP",
    badge: "🥉",
  },
];

export default function LeaderboardPreview() {
  return (
    <section
      id="leaderboard"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="rounded-3xl border border-cyan-500/10 bg-white/5 p-10 backdrop-blur">

        <div className="mb-10 flex items-center justify-between">

          <div>
            <p className="text-cyan-400 font-semibold">
              GLOBAL RANKINGS
            </p>

            <h2 className="mt-2 text-5xl font-black">
              Climb the Leaderboard
            </h2>
          </div>

          <Link
            to="/signup"
            className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300"
          >
            Join Now
          </Link>

        </div>

        <div className="space-y-5">

          {leaders.map((user) => (
            <div
              key={user.rank}
              className="flex items-center justify-between rounded-2xl border border-cyan-500/10 bg-[#0B1220] p-5"
            >
              <div className="flex items-center gap-5">

                <div className="text-3xl">
                  {user.badge}
                </div>

                <div>
                  <h3 className="text-xl font-bold">
                    {user.name}
                  </h3>

                  <p className="text-slate-400">
                    Rank #{user.rank}
                  </p>
                </div>

              </div>

              <div className="font-semibold text-cyan-300">
                {user.xp}
              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}
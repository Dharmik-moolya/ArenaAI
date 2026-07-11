import { Clock3 } from "lucide-react";

export default function ActivityFeed() {
  const user = JSON.parse(localStorage.getItem("user"));

  const activities = [];

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-6">

      <div className="mb-6 flex items-center gap-3">

        <Clock3 className="text-cyan-400" />

        <h2 className="text-2xl font-black text-white">
          Recent Activity
        </h2>

      </div>

      {activities.length === 0 ? (
        <div className="rounded-xl bg-white/5 p-6 text-center">

          <p className="text-slate-300">
            No activity yet, {user?.username || "Developer"}.
          </p>

          <p className="mt-2 text-sm text-slate-500">
            Solve your first challenge to start building your activity history.
          </p>

        </div>
      ) : (
        <div className="space-y-4">

          {activities.map((activity, index) => (
            <div
              key={index}
              className="rounded-xl bg-white/5 p-4 text-slate-300"
            >
              {activity}
            </div>
          ))}

        </div>
      )}

    </div>
  );
}
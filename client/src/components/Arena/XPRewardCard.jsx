import { Trophy } from "lucide-react";

export default function XPRewardCard({
  xp,
}) {
  return (
    <div className="rounded-3xl border border-yellow-500/20 bg-[#0B1220] p-6">

      <div className="flex items-center gap-4">

        <div className="rounded-2xl bg-yellow-500/10 p-4">
          <Trophy
            size={32}
            className="text-yellow-400"
          />
        </div>

        <div>

          <p className="text-slate-400">
            XP Reward
          </p>

          <h2 className="text-3xl font-black text-white">
            +{xp}
          </h2>

        </div>

      </div>

    </div>
  );
}
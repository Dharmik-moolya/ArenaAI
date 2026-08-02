import { Trophy } from "lucide-react";

export default function AchievementBadge({
  title,
  description,
  unlocked = false,
  xp = 0,
}) {
  return (
    <div
      className={`rounded-2xl border p-5 transition-all duration-300 ${
        unlocked
          ? "border-yellow-500 bg-yellow-500/10"
          : "border-gray-700 bg-[#141414]"
      }`}
    >
      <div className="flex items-center gap-4">
        <div
          className={`rounded-full p-3 ${
            unlocked
              ? "bg-yellow-500 text-black"
              : "bg-gray-700 text-gray-400"
          }`}
        >
          <Trophy size={28} />
        </div>

        <div className="flex-1">
          <h2
            className={`text-xl font-bold ${
              unlocked
                ? "text-yellow-400"
                : "text-gray-500"
            }`}
          >
            {title}
          </h2>

          <p className="mt-1 text-sm text-gray-400">
            {description}
          </p>

          <p className="mt-2 text-cyan-400 font-semibold">
            +{xp} XP
          </p>
        </div>

        <div>
          {unlocked ? (
            <span className="rounded-full bg-green-600 px-3 py-1 text-xs font-bold">
              UNLOCKED
            </span>
          ) : (
            <span className="rounded-full bg-gray-700 px-3 py-1 text-xs font-bold">
              LOCKED
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
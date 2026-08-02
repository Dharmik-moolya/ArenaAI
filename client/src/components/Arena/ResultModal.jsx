import XPAnimation from "./XPAnimation";

export default function ResultModal({
  isOpen,
  arena = "coding",
  correct = false,
  earnedXP = 0,
  level = 1,
  currentXP = 0,
  streak = 0,
  feedback = "",
  weakTopic = "",
  nextMission = "",
  onNext,
  onClose,
}) {
  if (!isOpen) return null;

  const arenaTitle = {
    coding: "💻 CHALLENGE COMPLETED",
    debugging: "🐞 BUG ELIMINATED",
    security: "🛡️ VULNERABILITY PATCHED",
  };

  const arenaColor = {
    coding: "from-blue-600 to-cyan-500",
    debugging: "from-orange-600 to-yellow-500",
    security: "from-red-600 to-pink-500",
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm">

      <div className="w-full max-w-3xl rounded-3xl bg-[#111827] shadow-2xl border border-[#2b2b2b] overflow-hidden">

        <div
          className={`bg-gradient-to-r ${arenaColor[arena]} p-8 text-center`}
        >
          <h1 className="text-4xl font-black text-white">
            {correct
              ? arenaTitle[arena]
              : "❌ MISSION FAILED"}
          </h1>

          <p className="mt-3 text-white/90">
            {correct
              ? "Excellent work! Keep climbing."
              : "Study the feedback and try again."}
          </p>
        </div>

        <div className="p-8">

          <XPAnimation xp={earnedXP} />

          <div className="mt-8 grid grid-cols-3 gap-5">

            <div className="rounded-2xl bg-[#1a2332] p-5 text-center">
              <p className="text-gray-400">
                Current XP
              </p>

              <h2 className="mt-2 text-3xl font-black text-yellow-400">
                {currentXP}
              </h2>
            </div>

            <div className="rounded-2xl bg-[#1a2332] p-5 text-center">
              <p className="text-gray-400">
                Level
              </p>

              <h2 className="mt-2 text-3xl font-black text-green-400">
                {level}
              </h2>
            </div>

            <div className="rounded-2xl bg-[#1a2332] p-5 text-center">
              <p className="text-gray-400">
                Streak
              </p>

              <h2 className="mt-2 text-3xl font-black text-orange-400">
                🔥 {streak}
              </h2>
            </div>

          </div>

          <div className="mt-8 rounded-2xl bg-[#1a2332] p-6">

            <h2 className="text-2xl font-bold text-cyan-400">
              🤖 AI Mentor
            </h2>

            <p className="mt-4 whitespace-pre-wrap text-gray-300">
              {feedback || "No feedback available."}
            </p>

            {weakTopic && (
              <div className="mt-5">
                <p className="text-red-400 font-semibold">
                  Weak Topic
                </p>

                <p className="text-white">
                  {weakTopic}
                </p>
              </div>
            )}

            {nextMission && (
              <div className="mt-5">
                <p className="text-green-400 font-semibold">
                  Recommended Next Mission
                </p>

                <p className="text-white">
                  {nextMission}
                </p>
              </div>
            )}

          </div>

          <div className="mt-8 flex justify-end gap-4">

            <button
              onClick={onClose}
              className="rounded-xl bg-gray-700 px-6 py-3 font-bold text-white hover:bg-gray-600"
            >
              Review
            </button>

            <button
              onClick={onNext}
              className="rounded-xl bg-cyan-500 px-6 py-3 font-bold text-black hover:bg-cyan-400"
            >
              Next Mission →
            </button>

          </div>

        </div>

      </div>

    </div>
  );
}
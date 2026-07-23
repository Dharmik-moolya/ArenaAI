import { MessageCircleQuestion } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DoubtDeskCard() {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl border border-purple-500/20 bg-[#0B1220] p-6 shadow-lg transition-all duration-300 hover:border-purple-500/50">

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">
            AI Doubt Desk
          </p>

          <h2 className="mt-2 text-2xl font-bold text-white">
            Stuck Somewhere?
          </h2>
        </div>

        <div className="rounded-2xl bg-purple-500/20 p-4">
          <MessageCircleQuestion
            size={32}
            className="text-purple-400"
          />
        </div>
      </div>

      <p className="mt-5 leading-relaxed text-slate-400">
        Ask ArenaAI about algorithms, debugging,
        React, backend development, databases,
        security, or interview questions.
      </p>

      <div className="mt-6 rounded-xl bg-[#05070A] p-4">
        <p className="text-sm text-slate-500">
          Example:
        </p>

        <p className="mt-2 text-sm text-cyan-400">
          "Why does Binary Search require a sorted array?"
        </p>
      </div>

      <button
        onClick={() => navigate("/doubts")}
        className="mt-6 w-full rounded-xl bg-purple-500 py-3 font-bold text-black transition-all duration-300 hover:bg-purple-400"
      >
        Open Doubt Desk →
      </button>

    </div>
  );
}
import { MessageCircleQuestion } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function DoubtDeskCard() {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl border border-purple-500/20 bg-[#0B1220] p-6">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-slate-400">
            Doubt Desk
          </p>

          <h2 className="mt-2 text-2xl font-black text-white">
            Stuck Somewhere?
          </h2>

        </div>

        <div className="rounded-2xl bg-purple-500/10 p-4">
          <MessageCircleQuestion
            size={30}
            className="text-purple-400"
          />
        </div>

      </div>

      <p className="mt-5 text-slate-400">
        Ask coding doubts, debugging questions, algorithm questions,
        or programming concepts here.
      </p>

      <button
        onClick={() => navigate("/doubts")}
        className="mt-6 rounded-xl bg-purple-500 px-6 py-3 font-semibold text-black transition hover:bg-purple-400"
      >
        Open Doubt Desk →
      </button>

    </div>
  );
}
import { Code2 } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function ChallengeCard() {
  const navigate = useNavigate();

  return (
    <div className="rounded-3xl border border-green-500/20 bg-[#0B1220] p-6">

      <div className="flex items-center justify-between">

        <div>

          <p className="text-slate-400">
            Today's Challenge
          </p>

          <h2 className="mt-2 text-2xl font-black text-white">
            Choose Your Arena
          </h2>

        </div>

        <div className="rounded-2xl bg-green-500/10 p-4">
          <Code2
            size={30}
            className="text-green-400"
          />
        </div>

      </div>

      <p className="mt-5 text-slate-400">
        Enter the Arena and compete in Coding, Debugging, or Security challenges to earn XP.
      </p>

      <button
        onClick={() => navigate("/arena")}
        className="mt-6 rounded-xl bg-green-500 px-6 py-3 font-semibold text-black transition hover:bg-green-400"
      >
        Enter Arena →
      </button>

    </div>
  );
}

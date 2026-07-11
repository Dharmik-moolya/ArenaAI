import { Trophy, Clock, Target } from "lucide-react";

export default function QuestionCard({ question }) {
  if (!question) {
    return (
      <div className="rounded-3xl bg-[#0B1220] p-8 text-white">
        No question selected.
      </div>
    );
  }

  return (
    <div className="h-full rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-8 overflow-y-auto">

      <div className="mb-6 flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-black text-white">
            {question.title}
          </h1>

          <p className="mt-2 text-slate-400">
            {question.category}
          </p>
        </div>

        <div className="rounded-xl bg-cyan-500/10 px-4 py-2 text-cyan-400 font-bold">
          {question.difficulty}
        </div>

      </div>

      <p className="text-slate-300 leading-8">
        {question.question}
      </p>

      <div className="mt-8 grid grid-cols-3 gap-4">

        <div className="rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-2 text-yellow-400">
            <Trophy size={18} />
            XP Reward
          </div>

          <p className="mt-2 text-2xl font-bold text-white">
            +{question.xp}
          </p>
        </div>

        <div className="rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-2 text-cyan-400">
            <Clock size={18} />
            Recommended
          </div>

          <p className="mt-2 text-2xl font-bold text-white">
            10 min
          </p>
        </div>

        <div className="rounded-2xl bg-white/5 p-4">
          <div className="flex items-center gap-2 text-green-400">
            <Target size={18} />
            Accuracy
          </div>

          <p className="mt-2 text-2xl font-bold text-white">
            85%
          </p>
        </div>

      </div>

      <div className="mt-8 rounded-2xl bg-[#05070A] p-5">

        <h2 className="mb-4 text-xl font-bold text-white">
          Example
        </h2>

        <p className="text-slate-400">
          Input:
        </p>

        <pre className="mt-2 rounded-xl bg-black/30 p-3 text-cyan-400">
          {question.sampleInput}
        </pre>

        <p className="mt-4 text-slate-400">
          Output:
        </p>

        <pre className="mt-2 rounded-xl bg-black/30 p-3 text-green-400">
          {question.expectedOutput}
        </pre>

      </div>

    </div>
  );
}
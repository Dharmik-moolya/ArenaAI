import { Play, Send, Lightbulb } from "lucide-react";

export default function ActionBar({
  onRun,
  onSubmit,
  onHint,
}) {
  return (
    <div className="flex items-center justify-between rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-5">

      <div>
        <h2 className="text-xl font-bold text-white">
          Actions
        </h2>

        <p className="text-slate-400">
          Run your code, submit your answer or use a hint.
        </p>
      </div>

      <div className="flex gap-4">

        <button
          onClick={onRun}
          className="flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 font-semibold text-black hover:bg-green-400"
        >
          <Play size={18} />
          Run
        </button>

        <button
          onClick={onSubmit}
          className="flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-black hover:bg-cyan-300"
        >
          <Send size={18} />
          Submit
        </button>

        <button
          onClick={onHint}
          className="flex items-center gap-2 rounded-xl bg-yellow-400 px-5 py-3 font-semibold text-black hover:bg-yellow-300"
        >
          <Lightbulb size={18} />
          Hint (-1 XP)
        </button>

      </div>
    </div>
  );
}
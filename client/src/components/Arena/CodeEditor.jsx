import { useState } from "react";
import { Play, Send } from "lucide-react";

export default function CodeEditor({ question }) {
  const [code, setCode] = useState(
    question?.starterCode || "// Start coding here..."
  );

  const [output, setOutput] = useState("");

  const runCode = () => {
    setOutput("Code executed successfully ✅");
  };

  const submitCode = () => {
    setOutput(
      `Submission successful 🎉\nYou earned ${question?.xp || 0} XP`
    );
  };

  return (
    <div className="flex h-full flex-col rounded-3xl border border-cyan-500/20 bg-[#0B1220]">

      <div className="flex items-center justify-between border-b border-cyan-500/10 p-5">

        <h2 className="text-2xl font-black text-white">
          Code Editor
        </h2>

        <div className="flex gap-3">

          <button
            onClick={runCode}
            className="flex items-center gap-2 rounded-xl bg-green-500 px-5 py-3 font-semibold text-black transition hover:bg-green-400"
          >
            <Play size={18} />
            Run
          </button>

          <button
            onClick={submitCode}
            className="flex items-center gap-2 rounded-xl bg-cyan-400 px-5 py-3 font-semibold text-black transition hover:bg-cyan-300"
          >
            <Send size={18} />
            Submit
          </button>

        </div>

      </div>

      <textarea
        value={code}
        onChange={(e) => setCode(e.target.value)}
        className="flex-1 resize-none bg-[#05070A] p-6 font-mono text-sm text-green-400 outline-none"
      />

      <div className="border-t border-cyan-500/10 bg-black/30 p-5">

        <h3 className="mb-3 text-lg font-bold text-white">
          Output
        </h3>

        <pre className="whitespace-pre-wrap rounded-xl bg-[#05070A] p-4 text-slate-300">
          {output || "Run your code to see output..."}
        </pre>

      </div>

    </div>
  );
}
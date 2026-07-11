import { useCode } from "../../contexts/CodeContext";

export default function ConsolePanel() {
  const { output } = useCode();

  return (
    <div className="h-48 rounded-2xl border border-cyan-500/20 bg-[#0B1220] p-5">
      <h2 className="mb-4 text-xl font-bold text-white">
        Console Output
      </h2>

      <div className="h-28 overflow-auto rounded-xl bg-[#111827] p-4 font-mono text-sm text-green-400 whitespace-pre-wrap">
        {output || "Waiting for code execution..."}
      </div>
    </div>
  );
}
import { Clock3 } from "lucide-react";
import { useEffect, useState } from "react";

export default function Timer({ resetTrigger }) {
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    setSeconds(0);
  }, [resetTrigger]);

  const minutes = String(Math.floor(seconds / 60)).padStart(2, "0");
  const secs = String(seconds % 60).padStart(2, "0");

  return (
    <div className="flex items-center gap-3 rounded-xl border border-cyan-500/20 bg-[#111827] px-4 py-2">
      <Clock3 className="text-cyan-400" size={20} />

      <span className="font-mono text-lg font-bold text-white">
        {minutes}:{secs}
      </span>
    </div>
  );
}
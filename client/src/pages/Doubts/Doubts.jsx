import { useState } from "react";

import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function Doubts() {
  const [doubt, setDoubt] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const submitDoubt = async () => {
    if (!doubt.trim()) return;

    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/doubt",
        {
          method: "POST",
          headers: {
            "Content-Type":
              "application/json",
          },
          body: JSON.stringify({
            doubt,
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        setAnswer(data.answer);
      } else {
        setAnswer(
          "Failed to get answer."
        );
      }
    } catch (error) {
      console.log(error);

      setAnswer(
        "Server connection failed."
      );
    }

    setLoading(false);
  };

  return (
    <div className="flex min-h-screen bg-[#05070A]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavbar />

        <main className="flex-1 p-8">
          <h1 className="text-5xl font-black text-white mb-6">
            AI Doubt Desk
          </h1>

          <div className="rounded-3xl bg-[#0B1220] p-6">
            <textarea
              value={doubt}
              onChange={(e) =>
                setDoubt(e.target.value)
              }
              placeholder="Ask your coding doubt..."
              className="w-full h-40 rounded-2xl bg-[#05070A] border border-white/10 p-5 text-white outline-none"
            />

            <button
              onClick={submitDoubt}
              disabled={loading}
              className="mt-5 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-black hover:bg-cyan-300"
            >
              {loading
                ? "Thinking..."
                : "Ask ArenaAI"}
            </button>
          </div>

          {answer && (
            <div className="mt-8 rounded-3xl bg-[#0B1220] p-6">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">
                ArenaAI Answer
              </h2>

              <p className="text-slate-300 whitespace-pre-wrap">
                {answer}
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}
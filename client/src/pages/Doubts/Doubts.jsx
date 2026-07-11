import { useState } from "react";
import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function Doubts() {
  const [question, setQuestion] = useState("");

  const [doubts, setDoubts] = useState([
    {
      id: 1,
      user: "Dharmik",
      title: "How does binary search work?",
      category: "DSA",
    },
    {
      id: 2,
      user: "Rahul",
      title: "Difference between let and var in JavaScript?",
      category: "JavaScript",
    },
  ]);

  const submitDoubt = () => {
    if (!question.trim()) return;

    const user =
      JSON.parse(localStorage.getItem("user")) || {};

    const newDoubt = {
      id: Date.now(),
      user: user.username || "Anonymous",
      title: question,
      category: "General",
    };

    setDoubts([newDoubt, ...doubts]);
    setQuestion("");
  };

  return (
    <div className="flex min-h-screen bg-[#05070A]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavbar />

        <main className="p-8">
          <h1 className="mb-8 text-5xl font-black text-white">
            Doubt Desk 💡
          </h1>

          <div className="mb-10 rounded-3xl bg-[#0B1220] p-6">
            <h2 className="mb-4 text-2xl font-bold text-white">
              Ask Your Doubt
            </h2>

            <textarea
              value={question}
              onChange={(e) =>
                setQuestion(e.target.value)
              }
              placeholder="Type your coding doubt here..."
              className="h-40 w-full rounded-2xl border border-cyan-500/20 bg-[#05070A] p-4 text-white outline-none focus:border-cyan-400"
            />

            <button
              onClick={submitDoubt}
              className="mt-5 rounded-xl bg-cyan-400 px-6 py-3 font-bold text-black transition hover:bg-cyan-300"
            >
              Post Doubt
            </button>
          </div>

          <div className="space-y-5">
            {doubts.map((doubt) => (
              <div
                key={doubt.id}
                className="rounded-3xl bg-[#0B1220] p-6"
              >
                <div className="mb-2 flex items-center justify-between">
                  <h2 className="text-xl font-bold text-white">
                    {doubt.title}
                  </h2>

                  <span className="rounded-full bg-cyan-400/20 px-3 py-1 text-sm text-cyan-400">
                    {doubt.category}
                  </span>
                </div>

                <p className="text-slate-400">
                  Asked by {doubt.user}
                </p>
              </div>
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}
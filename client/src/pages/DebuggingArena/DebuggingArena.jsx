import { useEffect, useState } from "react";
import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function DebuggingArena() {
  const [question, setQuestion] = useState(null);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchQuestion = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/ai-question/generate?type=debugging"
      );

      const data = await response.json();

      if (data.success) {
        setQuestion(data.question);

        setCode(
          data.question.starterCode ||
            "// Fix the bug here"
        );
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const submitFix = () => {
    alert(
      "Bug fix submitted successfully."
    );
  };

  const showHint = () => {
    alert(
      question?.hint ||
        "Check loops, conditions, variables and edge cases."
    );
  };

  useEffect(() => {
    fetchQuestion();
  }, []);

  return (
    <div className="flex min-h-screen bg-[#1e1e1e]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavbar />

        <main className="flex flex-1 overflow-hidden">

          {/* Question Panel */}
          <div className="w-[35%] overflow-y-auto border-r border-[#333] bg-[#252526] p-6">

            {loading ? (
              <h1 className="text-2xl text-white">
                Generating Bug...
              </h1>
            ) : (
              <>
                <h1 className="text-3xl font-bold text-white">
                  {question?.title}
                </h1>

                <div className="mt-4 flex gap-3">
                  <span className="rounded-lg bg-orange-500/20 px-3 py-1 text-orange-400">
                    {question?.difficulty}
                  </span>

                  <span className="rounded-lg bg-yellow-500/20 px-3 py-1 text-yellow-400">
                    +{question?.xpReward} XP
                  </span>
                </div>

                <p className="mt-6 whitespace-pre-wrap text-gray-300">
                  {question?.description}
                </p>
              </>
            )}

          </div>

          {/* VS Code Style Editor */}
          <div className="flex flex-1 flex-col bg-[#1e1e1e]">

            <div className="border-b border-[#333] bg-[#2d2d2d] px-4 py-2 text-gray-300">
              bugfix.js
            </div>

            <textarea
              value={code}
              onChange={(e) =>
                setCode(e.target.value)
              }
              spellCheck={false}
              className="flex-1 resize-none bg-[#1e1e1e] p-6 font-mono text-sm text-[#d4d4d4] outline-none"
            />

            <div className="flex gap-4 border-t border-[#333] bg-[#252526] p-4">

              <button
                onClick={submitFix}
                className="rounded-lg bg-green-600 px-5 py-2 font-bold hover:bg-green-500"
              >
                Submit Fix
              </button>

              <button
                onClick={showHint}
                className="rounded-lg bg-yellow-500 px-5 py-2 font-bold text-black hover:bg-yellow-400"
              >
                Hint
              </button>

              <button
                onClick={fetchQuestion}
                className="rounded-lg bg-orange-600 px-5 py-2 font-bold hover:bg-orange-500"
              >
                Next Bug
              </button>

            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
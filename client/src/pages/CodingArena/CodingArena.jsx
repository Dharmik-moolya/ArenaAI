import { useEffect, useState } from "react";
import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

export default function CodingArena() {
  const [question, setQuestion] = useState(null);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchQuestion = async () => {
    try {
      setLoading(true);

      const response = await fetch(
        "http://localhost:5000/api/ai-question/generate?type=coding"
      );

      const data = await response.json();

      if (data.success) {
        setQuestion(data.question);

        setCode(
          data.question.starterCode ||
          "// Write your solution here"
        );
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  const submitCode = async () => {
    try {
      /*
      ============================
      STEP 1 -> Evaluate Code
      ============================
      */

      const evaluationResponse =
        await fetch(
          "http://localhost:5000/api/evaluation/submit",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              arena: "coding",
              question,
              userCode: code,
            }),
          }
        );

      const evaluationData =
        await evaluationResponse.json();

      if (!evaluationData.success) {
        alert(
          "Code evaluation failed."
        );
        return;
      }

      /*
      ============================
      STEP 2 -> Update XP Engine
      ============================
      */

      const token =
        localStorage.getItem(
          "token"
        );

      const submissionResponse =
        await fetch(
          "http://localhost:5000/api/submission/submit",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",

              Authorization:
                `Bearer ${token}`,
            },

            body: JSON.stringify({
              questionId:
                question?._id,

              arena: "coding",

              isCorrect:
                evaluationData.result
                  .correct,
            }),
          }
        );

      const submissionData =
        await submissionResponse.json();

      if (
        !submissionData.success
      ) {
        alert(
          "XP update failed."
        );
        return;
      }

      /*
      ============================
      STEP 3 -> Show Result
      ============================
      */

      alert(
`Result: ${
evaluationData.result.correct
? "Correct ✅"
: "Incorrect ❌"
}

XP Earned:
${submissionData.earnedXP}

Current XP:
${submissionData.xp}

Current Level:
${submissionData.level}

Feedback:
${evaluationData.result.feedback}`
      );

      /*
      ============================
      STEP 4 -> Load Next Question
      ============================
      */

      fetchQuestion();

    } catch (error) {
      console.log(error);

      alert(
        "Failed to evaluate code."
      );
    }
  };

  const showHint = () => {
    alert(
      question?.hint ||
      "No hint available."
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
                Generating Question...
              </h1>
            ) : (
              <>
                <h1 className="text-3xl font-bold text-white">
                  {question?.title}
                </h1>

                <div className="mt-4 flex gap-3">

                  <span className="rounded-lg bg-blue-500/20 px-3 py-1 text-blue-400">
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

          {/* Code Editor */}

          <div className="flex flex-1 flex-col bg-[#1e1e1e]">

            <div className="border-b border-[#333] bg-[#2d2d2d] px-4 py-2 text-gray-300">
              solution.js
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
                onClick={submitCode}
                className="rounded-lg bg-green-600 px-5 py-2 font-bold hover:bg-green-500"
              >
                Submit
              </button>

              <button
                onClick={showHint}
                className="rounded-lg bg-yellow-500 px-5 py-2 font-bold text-black hover:bg-yellow-400"
              >
                Hint
              </button>

              <button
                onClick={fetchQuestion}
                className="rounded-lg bg-blue-600 px-5 py-2 font-bold hover:bg-blue-500"
              >
                Next Question
              </button>

            </div>

          </div>

        </main>

      </div>

    </div>
  );
}
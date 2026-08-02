import { useEffect, useState } from "react";
import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

const languageStarterTemplates = {
  javascript: `function solve(input) {
  // Secure this vulnerable code
}

console.log(solve(input));`,
  python: `def solve(input):
    # Secure this vulnerable code
    pass

print(solve(input))`,
  java: `public class Main {
    public static void main(String[] args) {
        // Secure this vulnerable code
    }
}`,
  cpp: `#include <bits/stdc++.h>
using namespace std;

int main() {
    // Secure this vulnerable code
    return 0;
}`,
  c: `#include <stdio.h>

int main() {
    // Secure this vulnerable code
    return 0;
}`,
  typescript: `function solve(input: any) {
  // Secure this vulnerable code
}

console.log(solve(input));`,
  go: `package main

import "fmt"

func main() {
    // Secure this vulnerable code
    fmt.Println()
}`,
  rust: `fn main() {
    // Secure this vulnerable code
}`,
};

const languageLabels = {
  javascript: "JavaScript",
  python: "Python",
  java: "Java",
  cpp: "C++",
  c: "C",
  typescript: "TypeScript",
  go: "Go",
  rust: "Rust",
};

export default function SecurityArena() {
  const [question, setQuestion] = useState(null);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(true);
  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [running, setRunning] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [consoleOutput, setConsoleOutput] = useState(
    "Run your code to see the output here."
  );

  const fetchQuestion = async () => {
    try {
      setLoading(true);
      setQuestion(null);
      setConsoleOutput("Run your code to see the output here.");

      const response = await fetch(
        `http://localhost:5000/api/ai-question/generate?type=security&language=${selectedLanguage}`
      );

      const data = await response.json();

      if (data.success) {
        setQuestion(data.question);

        setCode(
          data.question?.starterCode ||
            data.question?.vulnerableCode ||
            languageStarterTemplates[selectedLanguage] ||
            languageStarterTemplates.javascript
        );
      } else {
        setConsoleOutput("Failed to load question.");
      }

      setLoading(false);
    } catch (error) {
      console.log(error);
      setConsoleOutput("Failed to load question.");
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedLanguage]);

  const runCode = async () => {
    try {
      setRunning(true);
      setConsoleOutput("Running code...");

      const response = await fetch(
        "http://localhost:5000/api/code/run",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            code,
            language: selectedLanguage,
            testCases: question?.testCases || [],
          }),
        }
      );

      const data = await response.json();

      if (data.success) {
        const result = data.result;

        setConsoleOutput(
          typeof result === "string"
            ? result
            : JSON.stringify(result, null, 2)
        );
      } else {
        setConsoleOutput(
          data.message || "Code execution failed."
        );
      }
    } catch (error) {
      console.log(error);
      setConsoleOutput("Code execution failed.");
    } finally {
      setRunning(false);
    }
  };

  const submitFix = async () => {
    try {
      setSubmitting(true);
      setConsoleOutput("Evaluating security fix...");

      const evaluationResponse = await fetch(
        "http://localhost:5000/api/evaluation/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            arena: "security",
            question,
            userCode: code,
            language: selectedLanguage,
          }),
        }
      );

      const evaluationData = await evaluationResponse.json();

      console.log("Evaluation Response:");
      console.log(evaluationData);

      if (!evaluationData.success) {
        setConsoleOutput("Security fix evaluation failed.");
        setSubmitting(false);
        return;
      }

      const token = localStorage.getItem("token");

      const submissionResponse = await fetch(
        "http://localhost:5000/api/submission/submit",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            questionId: question?._id,
            arena: "security",
            isCorrect: evaluationData.result.correct,
            topic: question?.topic,
            difficulty: question?.difficulty,
            hintsUsed: 0,
            timeTaken: 0,
          }),
        }
      );

      const submissionData = await submissionResponse.json();

      if (!submissionData.success) {
        setConsoleOutput("XP update failed.");
        setSubmitting(false);
        return;
      }

      setConsoleOutput(
        `Result: ${
          evaluationData.result.correct
            ? "Correct ✅"
            : "Incorrect ❌"
        }

XP Earned: ${submissionData.earnedXP}

Current XP: ${submissionData.xp}

Current Level: ${submissionData.level}

Feedback:
${evaluationData.result.feedback || "No feedback available."}`
      );

      fetchQuestion();
    } catch (error) {
      console.log(error);
      setConsoleOutput("Failed to evaluate security fix.");
    } finally {
      setSubmitting(false);
    }
  };

  const showHint = () => {
    setConsoleOutput(
      question?.hint ||
        "Check authentication, validation, permissions, input sanitization, and access control."
    );
  };

  return (
    <div className="flex min-h-screen bg-[#1e1e1e]">
      <Sidebar />

      <div className="flex flex-1 flex-col">
        <TopNavbar />

        <main className="flex flex-1 overflow-hidden">
          <div className="w-[35%] overflow-y-auto border-r border-[#333] bg-[#252526] p-6">
            <div className="mb-4">
              <label className="mb-2 block text-sm font-semibold text-gray-300">
                Language
              </label>

              <select
                value={selectedLanguage}
                onChange={(e) =>
                  setSelectedLanguage(e.target.value)
                }
                className="w-full rounded-xl border border-[#444] bg-[#1e1e1e] px-4 py-3 text-white outline-none"
              >
                <option value="javascript">JavaScript</option>
                <option value="python">Python</option>
                <option value="java">Java</option>
                <option value="cpp">C++</option>
                <option value="c">C</option>
                <option value="typescript">TypeScript</option>
                <option value="go">Go</option>
                <option value="rust">Rust</option>
              </select>
            </div>

            {loading ? (
              <h1 className="text-2xl text-white">
                Generating Vulnerability...
              </h1>
            ) : (
              <>
                <h1 className="text-3xl font-bold text-white">
                  {question?.title || "Security Arena"}
                </h1>

                <div className="mt-4 flex flex-wrap gap-3">
                  <span className="rounded-lg bg-red-500/20 px-3 py-1 text-red-400">
                    {question?.difficulty || "Adaptive"}
                  </span>

                  <span className="rounded-lg bg-yellow-500/20 px-3 py-1 text-yellow-400">
                    +{question?.xpReward || 50} XP
                  </span>

                  <span className="rounded-lg bg-cyan-500/20 px-3 py-1 text-cyan-400">
                    {question?.topic || "Security"}
                  </span>
                </div>

                <p className="mt-6 whitespace-pre-wrap text-gray-300">
                  {question?.description}
                </p>
              </>
            )}
          </div>

          <div className="flex flex-1 flex-col bg-[#1e1e1e]">
            <div className="flex items-center justify-between border-b border-[#333] bg-[#2d2d2d] px-4 py-2 text-gray-300">
              <span>security.{languageLabels[selectedLanguage]?.toLowerCase() || "js"}</span>

              <button
                onClick={runCode}
                disabled={running}
                className="rounded-lg bg-sky-600 px-4 py-2 text-sm font-semibold text-white hover:bg-sky-500 disabled:opacity-60"
              >
                {running ? "Running..." : "Run Code"}
              </button>
            </div>

            <textarea
              value={code}
              onChange={(e) => setCode(e.target.value)}
              spellCheck={false}
              className="flex-1 resize-none bg-[#1e1e1e] p-6 font-mono text-sm text-[#d4d4d4] outline-none"
            />

            <div className="flex flex-wrap gap-4 border-t border-[#333] bg-[#252526] p-4">
              <button
                onClick={submitFix}
                disabled={submitting}
                className="rounded-lg bg-green-600 px-5 py-2 font-bold hover:bg-green-500 disabled:opacity-60"
              >
                {submitting ? "Submitting..." : "Submit Security Fix"}
              </button>

              <button
                onClick={showHint}
                className="rounded-lg bg-yellow-500 px-5 py-2 font-bold text-black hover:bg-yellow-400"
              >
                Hint
              </button>

              <button
                onClick={fetchQuestion}
                className="rounded-lg bg-red-600 px-5 py-2 font-bold hover:bg-red-500"
              >
                Next Vulnerability
              </button>
            </div>

            <div className="border-t border-[#333] bg-[#101010] p-4">
              <div className="mb-3 text-sm font-semibold text-gray-300">
                Console Output
              </div>

              <pre className="min-h-40 whitespace-pre-wrap rounded-2xl border border-[#333] bg-black p-4 font-mono text-sm text-green-400">
                {consoleOutput}
              </pre>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
import { useState } from "react";

import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

import QuestionCard from "../../components/Arena/QuestionCard";
import CodeEditor from "../../components/Arena/CodeEditor";
import TestCasePanel from "../../components/Arena/TestCasePanel";
import ProgressBar from "../../components/Arena/ProgressBar";
import XPRewardCard from "../../components/Arena/XPRewardCard";

import codingQuestions from "../../constants/codingQuestions";

export default function CodingArena() {
  const [questionIndex, setQuestionIndex] = useState(0);

  const currentQuestion =
    codingQuestions[questionIndex];

  return (
    <div className="flex min-h-screen bg-[#05070A]">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <TopNavbar />

        <main className="flex-1 p-8">

          <div className="mb-6 grid grid-cols-2 gap-5">

            <ProgressBar
              current={questionIndex + 1}
              total={codingQuestions.length}
            />

            <XPRewardCard
              xp={currentQuestion.xp}
            />

          </div>

          <div className="grid gap-6 lg:grid-cols-2">

            <QuestionCard
              question={currentQuestion}
            />

            <CodeEditor
              question={currentQuestion}
            />

          </div>

          <div className="mt-6">

            <TestCasePanel
              question={currentQuestion}
            />

          </div>

          <div className="mt-6 flex justify-end">

            <button
              onClick={() => {
                if (
                  questionIndex <
                  codingQuestions.length - 1
                ) {
                  setQuestionIndex(
                    questionIndex + 1
                  );
                }
              }}
              className="rounded-xl bg-cyan-400 px-6 py-3 font-bold text-black hover:bg-cyan-300"
            >
              Next Question →
            </button>

          </div>

        </main>

      </div>

    </div>
  );
}
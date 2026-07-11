import { useState } from "react";

import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

import ProgressBar from "../../components/Arena/ProgressBar";
import XPRewardCard from "../../components/Arena/XPRewardCard";

import debuggingQuestions from "../../constants/debuggingQuestions";

export default function DebuggingArena() {
  const [questionIndex, setQuestionIndex] =
    useState(0);

  const currentQuestion =
    debuggingQuestions[questionIndex];

  return (
    <div className="flex min-h-screen bg-[#05070A]">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <TopNavbar />

        <main className="flex-1 p-8">

          <div className="mb-6 grid grid-cols-2 gap-5">

            <ProgressBar
              current={questionIndex + 1}
              total={debuggingQuestions.length}
            />

            <XPRewardCard
              xp={currentQuestion.xp}
            />

          </div>

          <div className="rounded-3xl border border-orange-500/20 bg-[#0B1220] p-8">

            <div className="flex items-center justify-between">

              <h1 className="text-4xl font-black text-white">
                {currentQuestion.title}
              </h1>

              <span className="rounded-xl bg-orange-500/20 px-4 py-2 font-bold text-orange-400">
                {currentQuestion.difficulty}
              </span>

            </div>

            <p className="mt-6 text-xl text-slate-300">
              {currentQuestion.question}
            </p>

            <div className="mt-8 rounded-2xl bg-[#05070A] p-6">

              <pre className="overflow-x-auto text-red-400">
                {currentQuestion.buggyCode}
              </pre>

            </div>

            <details className="mt-6">

              <summary className="cursor-pointer text-yellow-400">
                Show Hint (-1 XP)
              </summary>

              <p className="mt-4 text-slate-300">
                {currentQuestion.hint}
              </p>

            </details>

            <details className="mt-4">

              <summary className="cursor-pointer text-green-400">
                Show Solution
              </summary>

              <p className="mt-4 text-slate-300">
                {currentQuestion.answer}
              </p>

            </details>

          </div>

          <div className="mt-6 flex justify-end">

            <button
              onClick={() => {
                if (
                  questionIndex <
                  debuggingQuestions.length - 1
                ) {
                  setQuestionIndex(
                    questionIndex + 1
                  );
                }
              }}
              className="rounded-xl bg-orange-400 px-6 py-3 font-bold text-black hover:bg-orange-300"
            >
              Next Bug →
            </button>

          </div>

        </main>

      </div>

    </div>
  );
}
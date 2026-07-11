import { useState } from "react";

import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";

import ProgressBar from "../../components/Arena/ProgressBar";
import XPRewardCard from "../../components/Arena/XPRewardCard";

import securityQuestions from "../../constants/securityQuestions";

export default function SecurityArena() {
  const [questionIndex, setQuestionIndex] =
    useState(0);

  const [selected, setSelected] =
    useState("");

  const currentQuestion =
    securityQuestions[questionIndex];

  return (
    <div className="flex min-h-screen bg-[#05070A]">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <TopNavbar />

        <main className="flex-1 p-8">

          <div className="mb-6 grid grid-cols-2 gap-5">

            <ProgressBar
              current={questionIndex + 1}
              total={securityQuestions.length}
            />

            <XPRewardCard
              xp={currentQuestion.xp}
            />

          </div>

          <div className="rounded-3xl border border-red-500/20 bg-[#0B1220] p-8">

            <h1 className="text-4xl font-black text-white">
              {currentQuestion.title}
            </h1>

            <p className="mt-6 text-xl text-slate-300">
              {currentQuestion.question}
            </p>

            <div className="mt-8 space-y-4">

              {currentQuestion.options.map(
                (option) => (
                  <button
                    key={option}
                    onClick={() =>
                      setSelected(option)
                    }
                    className={`w-full rounded-2xl border p-5 text-left transition ${
                      selected === option
                        ? "border-red-400 bg-red-400/10 text-red-400"
                        : "border-white/10 bg-[#05070A] text-white"
                    }`}
                  >
                    {option}
                  </button>
                )
              )}

            </div>

            {selected && (
              <div className="mt-8 rounded-2xl bg-[#05070A] p-6">

                <p className="text-white">

                  {selected ===
                  currentQuestion.correctAnswer
                    ? "✅ Correct Answer"
                    : "❌ Incorrect"}

                </p>

                <p className="mt-4 text-slate-400">
                  {currentQuestion.explanation}
                </p>

              </div>
            )}

          </div>

          <div className="mt-6 flex justify-end">

            <button
              onClick={() => {
                if (
                  questionIndex <
                  securityQuestions.length - 1
                ) {
                  setQuestionIndex(
                    questionIndex + 1
                  );
                  setSelected("");
                }
              }}
              className="rounded-xl bg-red-400 px-6 py-3 font-bold text-black hover:bg-red-300"
            >
              Next Question →
            </button>

          </div>

        </main>

      </div>

    </div>
  );
}
import { Link } from "react-router-dom";

export default function ArenaPreview() {
  return (
    <section
      id="arena"
      className="mx-auto max-w-7xl px-6 py-24"
    >
      <div className="rounded-3xl border border-cyan-500/10 bg-white/5 p-10 backdrop-blur">

        <div className="grid items-center gap-12 lg:grid-cols-2">

          {/* Left */}
          <div>
            <p className="mb-3 text-cyan-400 font-semibold">
              CODING ARENA
            </p>

            <h2 className="text-5xl font-black leading-tight">
              Solve Real Coding Challenges
            </h2>

            <p className="mt-6 text-slate-400 leading-8">
              Practice with AI-generated coding questions, receive instant
              feedback, earn XP, maintain your streak, and improve every day.
            </p>

            <Link
              to="/signup"
              className="mt-10 inline-block rounded-xl bg-cyan-400 px-8 py-4 font-semibold text-black transition hover:scale-105"
            >
              Enter Arena
            </Link>
          </div>

          {/* Right Preview */}
          <div className="rounded-2xl border border-cyan-500/10 bg-[#0B1220] p-6">

            <div className="mb-4 flex gap-2">
              <div className="h-3 w-3 rounded-full bg-red-500" />
              <div className="h-3 w-3 rounded-full bg-yellow-500" />
              <div className="h-3 w-3 rounded-full bg-green-500" />
            </div>

            <pre className="overflow-auto text-sm leading-7 text-cyan-300">
{`function twoSum(nums, target) {
  // Write your solution here

}`}
            </pre>

          </div>

        </div>

      </div>
    </section>
  );
}
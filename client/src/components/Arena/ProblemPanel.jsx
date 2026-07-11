import { CircleDot } from "lucide-react";

export default function ProblemPanel() {
  return (
    <div className="h-full overflow-y-auto rounded-2xl border border-cyan-500/20 bg-[#0B1220] p-6">

      <div className="mb-6 flex items-center justify-between">

        <div>
          <h1 className="text-3xl font-black text-white">
            Two Sum
          </h1>

          <p className="mt-2 text-sm text-slate-400">
            Arrays • Easy • +20 XP
          </p>
        </div>

        <span className="rounded-full bg-green-500/20 px-4 py-2 text-sm font-semibold text-green-400">
          Easy
        </span>

      </div>

      <div className="space-y-6 text-slate-300">

        <div>

          <h2 className="mb-2 font-bold text-white">
            Problem
          </h2>

          <p>
            Given an array of integers and a target value,
            return the indices of the two numbers whose sum
            equals the target.
          </p>

        </div>

        <div>

          <h2 className="mb-2 font-bold text-white">
            Example
          </h2>

          <div className="rounded-xl bg-[#111827] p-4 font-mono text-sm">

            nums = [2,7,11,15]

            <br />

            target = 9

            <br /><br />

            Output:

            <br />

            [0,1]

          </div>

        </div>

        <div>

          <h2 className="mb-2 font-bold text-white">
            Constraints
          </h2>

          <ul className="space-y-2">

            <li className="flex items-center gap-2">
              <CircleDot size={12} />
              2 ≤ nums.length ≤ 10⁴
            </li>

            <li className="flex items-center gap-2">
              <CircleDot size={12} />
              Only one valid answer exists.
            </li>

          </ul>

        </div>

      </div>

    </div>
  );
}
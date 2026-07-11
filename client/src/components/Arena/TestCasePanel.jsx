export default function TestCasePanel({ question }) {
  if (!question) {
    return null;
  }

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-6">

      <h2 className="mb-5 text-2xl font-black text-white">
        Test Cases
      </h2>

      <div className="space-y-5">

        <div className="rounded-2xl bg-[#05070A] p-5">

          <p className="text-slate-400">
            Input
          </p>

          <pre className="mt-2 text-cyan-400">
            {question.sampleInput}
          </pre>

        </div>

        <div className="rounded-2xl bg-[#05070A] p-5">

          <p className="text-slate-400">
            Expected Output
          </p>

          <pre className="mt-2 text-green-400">
            {question.expectedOutput}
          </pre>

        </div>

        <div className="rounded-2xl bg-[#05070A] p-5">

          <p className="text-slate-400">
            Explanation
          </p>

          <p className="mt-2 text-white">
            {question.explanation}
          </p>

        </div>

      </div>

    </div>
  );
}
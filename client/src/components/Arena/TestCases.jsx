export default function TestCases() {
  const testCases = [
    {
      input: "nums = [2,7,11,15], target = 9",
      expected: "[0,1]",
    },
    {
      input: "nums = [3,2,4], target = 6",
      expected: "[1,2]",
    },
  ];

  return (
    <div className="rounded-2xl border border-cyan-500/20 bg-[#0B1220] p-5">

      <h2 className="mb-5 text-xl font-bold text-white">
        Test Cases
      </h2>

      <div className="space-y-4">

        {testCases.map((test, index) => (
          <div
            key={index}
            className="rounded-xl bg-[#111827] p-4"
          >
            <p className="text-cyan-400 font-semibold">
              Test Case {index + 1}
            </p>

            <p className="mt-2 text-slate-300">
              <strong>Input:</strong> {test.input}
            </p>

            <p className="mt-2 text-green-400">
              <strong>Expected:</strong> {test.expected}
            </p>
          </div>
        ))}

      </div>

    </div>
  );
}
export default function ProgressBar({
  current,
  total,
}) {
  const percentage =
    total === 0
      ? 0
      : (current / total) * 100;

  return (
    <div className="rounded-3xl border border-cyan-500/20 bg-[#0B1220] p-6">

      <div className="mb-3 flex justify-between">

        <span className="font-semibold text-white">
          Progress
        </span>

        <span className="text-cyan-400">
          {current}/{total}
        </span>

      </div>

      <div className="h-4 overflow-hidden rounded-full bg-[#05070A]">

        <div
          className="h-full rounded-full bg-cyan-400 transition-all duration-500"
          style={{
            width: `${percentage}%`,
          }}
        />

      </div>

    </div>
  );
}
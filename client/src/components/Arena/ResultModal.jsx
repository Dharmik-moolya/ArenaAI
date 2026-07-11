export default function ResultModal({
  open,
  success,
  xp,
  onClose,
}) {
  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">

      <div className="w-[450px] rounded-3xl bg-[#0B1220] p-8 text-center">

        <h1 className="text-4xl font-black text-white">

          {success
            ? "Correct 🎉"
            : "Incorrect ❌"}

        </h1>

        <p className="mt-5 text-slate-400">

          {success
            ? `You earned ${xp} XP`
            : "Try again or use a hint."}

        </p>

        <button
          onClick={onClose}
          className="mt-8 rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black hover:bg-cyan-300"
        >
          Continue
        </button>

      </div>

    </div>
  );
}
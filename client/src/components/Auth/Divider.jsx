export default function Divider({ text = "OR" }) {
  return (
    <div className="my-6 flex items-center">
      <div className="h-px flex-1 bg-cyan-500/20"></div>

      <span className="mx-4 text-sm font-medium text-slate-400">
        {text}
      </span>

      <div className="h-px flex-1 bg-cyan-500/20"></div>
    </div>
  );
}
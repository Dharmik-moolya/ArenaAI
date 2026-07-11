export default function AuthCard({ title, subtitle, children }) {
  return (
    <div className="rounded-3xl border border-cyan-500/10 bg-white/5 p-8 shadow-2xl backdrop-blur-xl">

      <h1 className="text-4xl font-black text-white">
        {title}
      </h1>

      <p className="mt-3 mb-8 text-slate-400">
        {subtitle}
      </p>

      {children}

    </div>
  );
}
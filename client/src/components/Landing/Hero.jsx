import { Link } from "react-router-dom";

export default function Hero() {
  return (
    <section className="relative overflow-hidden px-6 py-28">

      {/* Background Glow */}
      <div className="absolute left-1/2 top-24 h-96 w-96 -translate-x-1/2 rounded-full bg-cyan-500/20 blur-[140px]" />

      <div className="relative mx-auto max-w-7xl text-center">

        <p className="mb-6 inline-block rounded-full border border-cyan-500/20 bg-cyan-500/10 px-5 py-2 text-sm text-cyan-300">
          🚀 AI Powered Coding Platform
        </p>

        <h1 className="mx-auto max-w-5xl text-6xl font-black leading-tight md:text-7xl">
          Master Coding
          <span className="block bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
            Like a Game
          </span>
        </h1>

        <p className="mx-auto mt-8 max-w-3xl text-lg leading-8 text-slate-400">
          Solve AI-generated coding challenges, earn XP, unlock achievements,
          climb leaderboards, and learn with your personal AI mentor.
        </p>

        <div className="mt-12 flex justify-center gap-5">

          <Link
            to="/signup"
            className="rounded-xl bg-cyan-400 px-8 py-4 font-semibold text-black transition hover:scale-105"
          >
            Start Free
          </Link>

          <Link
            to="/login"
            className="rounded-xl border border-cyan-500/30 px-8 py-4 text-cyan-300 transition hover:bg-cyan-500/10"
          >
            Login
          </Link>

        </div>

      </div>
    </section>
  );
}
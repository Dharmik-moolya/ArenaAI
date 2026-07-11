import { Link } from "react-router-dom";

export default function Landing() {
  return (
    <div className="min-h-screen bg-[#05070A] text-white">

      <nav className="flex items-center justify-between border-b border-cyan-500/10 px-12 py-6">

        <h1 className="text-4xl font-black text-cyan-400">
          DevArena
        </h1>

        <div className="flex gap-4">

          <Link
            to="/login"
            className="rounded-xl border border-cyan-400 px-6 py-3 text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="rounded-xl bg-cyan-400 px-6 py-3 font-semibold text-black transition hover:bg-cyan-300"
          >
            Sign Up
          </Link>

        </div>

      </nav>

      <section className="mx-auto flex max-w-7xl flex-col items-center px-8 py-32 text-center">

        <h1 className="text-7xl font-black leading-tight">
          Become a Better
          <span className="text-cyan-400"> Developer </span>
          Every Day
        </h1>

        <p className="mt-8 max-w-3xl text-2xl text-slate-400">
          Practice coding challenges, debugging missions and
          security tasks while earning XP, climbing leaderboards
          and improving your skills.
        </p>

        <div className="mt-12 flex gap-6">

          <Link
            to="/signup"
            className="rounded-2xl bg-cyan-400 px-10 py-5 text-xl font-bold text-black transition hover:bg-cyan-300"
          >
            Start Your Journey
          </Link>

          <Link
            to="/login"
            className="rounded-2xl border border-cyan-400 px-10 py-5 text-xl font-bold text-cyan-400 transition hover:bg-cyan-400 hover:text-black"
          >
            Login
          </Link>

        </div>

      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-8 pb-32 lg:grid-cols-3">

        <div className="rounded-3xl bg-[#0B1220] p-8">
          <h2 className="text-3xl font-bold text-cyan-400">
            Coding Arena
          </h2>

          <p className="mt-4 text-slate-400">
            Solve coding problems and gain XP.
          </p>
        </div>

        <div className="rounded-3xl bg-[#0B1220] p-8">
          <h2 className="text-3xl font-bold text-cyan-400">
            Debugging Arena
          </h2>

          <p className="mt-4 text-slate-400">
            Find bugs, fix issues and sharpen your debugging skills.
          </p>
        </div>

        <div className="rounded-3xl bg-[#0B1220] p-8">
          <h2 className="text-3xl font-bold text-cyan-400">
            Security Arena
          </h2>

          <p className="mt-4 text-slate-400">
            Learn secure coding and discover vulnerabilities.
          </p>
        </div>

      </section>

    </div>
  );
}
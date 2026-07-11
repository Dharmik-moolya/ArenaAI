import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 border-b border-cyan-500/10 bg-[#05070A]/90 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link
          to="/"
          className="text-3xl font-black text-cyan-400"
        >
          Arena AI
        </Link>

        {/* Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#features" className="text-slate-300 hover:text-cyan-400 transition">
            Features
          </a>

          <a href="#arena" className="text-slate-300 hover:text-cyan-400 transition">
            Arena
          </a>

          <a href="#leaderboard" className="text-slate-300 hover:text-cyan-400 transition">
            Leaderboard
          </a>

          <a href="#about" className="text-slate-300 hover:text-cyan-400 transition">
            About
          </a>
        </nav>

        {/* Buttons */}
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="rounded-xl border border-cyan-500/30 px-5 py-2 text-cyan-400 transition hover:bg-cyan-500/10"
          >
            Login
          </Link>

          <Link
            to="/signup"
            className="rounded-xl bg-cyan-400 px-5 py-2 font-semibold text-black transition hover:bg-cyan-300"
          >
            Get Started
          </Link>
        </div>
      </div>
    </header>
  );
}
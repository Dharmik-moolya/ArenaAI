import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="border-t border-cyan-500/10 bg-[#040608]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-6 py-10 md:flex-row">

        <div>
          <h2 className="text-2xl font-black text-cyan-400">
            Arena AI
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Learn. Code. Compete. Grow.
          </p>
        </div>

        <div className="flex gap-8 text-slate-400">

          <a href="#features" className="hover:text-cyan-400">
            Features
          </a>

          <a href="#arena" className="hover:text-cyan-400">
            Arena
          </a>

          <Link to="/login" className="hover:text-cyan-400">
            Login
          </Link>

          <Link to="/signup" className="hover:text-cyan-400">
            Signup
          </Link>

        </div>

      </div>

      <div className="border-t border-cyan-500/10 py-6 text-center text-sm text-slate-500">
        © 2026 Arena AI. All rights reserved.
      </div>
    </footer>
  );
}
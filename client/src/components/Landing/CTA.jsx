import { Link } from "react-router-dom";

export default function CTA() {
  return (
    <section className="px-6 py-28">
      <div className="mx-auto max-w-5xl rounded-3xl border border-cyan-500/10 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 p-16 text-center">

        <h2 className="text-5xl font-black">
          Ready to Become
          <span className="block text-cyan-400">
            an Elite Developer?
          </span>
        </h2>

        <p className="mx-auto mt-8 max-w-2xl text-lg text-slate-400">
          Join Arena AI today, solve coding challenges, earn XP,
          learn with AI, and compete with developers worldwide.
        </p>

        <Link
          to="/signup"
          className="mt-10 inline-block rounded-xl bg-cyan-400 px-8 py-4 font-semibold text-black transition hover:bg-cyan-300"
        >
          Get Started Free
        </Link>

      </div>
    </section>
  );
}
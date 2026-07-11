import { FcGoogle } from "react-icons/fc";

export default function SocialLogin() {
  return (
    <button
      disabled
      className="flex w-full cursor-not-allowed items-center justify-center gap-3 rounded-xl border border-cyan-500/20 bg-[#0B1220] py-3 text-slate-400"
    >
      <FcGoogle size={22} />
      Google Login (Coming Soon)
    </button>
  );
}
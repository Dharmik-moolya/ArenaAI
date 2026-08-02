import { useEffect, useState } from "react";

export default function XPAnimation({
  xp = 0,
  duration = 1200,
}) {
  const [displayXP, setDisplayXP] = useState(0);

  useEffect(() => {
    let start = 0;

    const increment = Math.max(
      1,
      Math.ceil(xp / (duration / 16))
    );

    const timer = setInterval(() => {
      start += increment;

      if (start >= xp) {
        start = xp;
        clearInterval(timer);
      }

      setDisplayXP(start);
    }, 16);

    return () => clearInterval(timer);
  }, [xp, duration]);

  return (
    <div className="flex flex-col items-center justify-center">

      <div className="text-6xl font-black text-yellow-400 animate-pulse">
        +{displayXP}
      </div>

      <div className="mt-2 text-xl font-semibold text-white">
        XP Earned
      </div>

    </div>
  );
}
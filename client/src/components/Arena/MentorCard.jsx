import { useEffect, useState } from "react";
import {
  Brain,
  Target,
  TrendingUp,
  Shield,
  Trophy,
} from "lucide-react";

export default function MentorCard() {
  const [mentor, setMentor] = useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {
    fetchMentor();
  }, []);

  const fetchMentor = async () => {
    try {
      const token =
        localStorage.getItem("token");

      const response = await fetch(
        "http://localhost:5000/api/mentor",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data =
        await response.json();

      if (data.success) {
        setMentor(data.mentor);
      }

      setLoading(false);

    } catch (error) {
      console.log(error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="rounded-3xl bg-[#111827] p-6 text-white">
        Loading AI Mentor...
      </div>
    );
  }

  return (
    <div className="rounded-3xl bg-[#111827] p-8 shadow-xl">

      <div className="mb-8 flex items-center gap-4">

        <div className="rounded-full bg-cyan-500/20 p-4">
          <Brain
            size={36}
            className="text-cyan-400"
          />
        </div>

        <div>

          <h1 className="text-3xl font-black text-white">
            AI Mentor
          </h1>

          <p className="text-gray-400">
            Your Personal Learning Coach
          </p>

        </div>

      </div>

      <div className="space-y-6">

        <Card
          icon={<TrendingUp />}
          title="Summary"
          value={mentor.summary}
        />

        <Card
          icon={<Shield />}
          title="Weak Topic"
          value={mentor.weakTopic}
        />

        <Card
          icon={<Target />}
          title="Recommended Next"
          value={mentor.nextTopic}
        />

        <Card
          icon={<Trophy />}
          title="Today's Goal"
          value={mentor.dailyGoal}
        />

      </div>

      <div className="mt-8 grid grid-cols-2 gap-6">

        <Stat
          title="Confidence"
          value={`${mentor.confidence}%`}
          color="text-cyan-400"
        />

        <Stat
          title="Interview Readiness"
          value={`${mentor.interviewReadiness}%`}
          color="text-green-400"
        />

      </div>

    </div>
  );
}

function Card({
  icon,
  title,
  value,
}) {
  return (
    <div className="rounded-2xl bg-[#1A2332] p-5">

      <div className="mb-3 flex items-center gap-3 text-cyan-400">

        {icon}

        <h2 className="font-bold">
          {title}
        </h2>

      </div>

      <p className="whitespace-pre-wrap text-gray-300">
        {value}
      </p>

    </div>
  );
}

function Stat({
  title,
  value,
  color,
}) {
  return (
    <div className="rounded-2xl bg-[#1A2332] p-5 text-center">

      <p className="text-gray-400">
        {title}
      </p>

      <h2
        className={`mt-2 text-4xl font-black ${color}`}
      >
        {value}
      </h2>

    </div>
  );
}
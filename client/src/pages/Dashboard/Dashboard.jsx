import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";
import WelcomeBanner from "../../components/Dashboard/WelcomeBanner";
import XPCard from "../../components/Dashboard/XPCard";
import StreakCard from "../../components/Dashboard/StreakCard";
import ChallengeCard from "../../components/Dashboard/ChallengeCard";
import DoubtDeskCard from "../../components/Dashboard/DoubtDeskCard";
import LeaderboardWidget from "../../components/Dashboard/LeaderboardWidget";
import ActivityFeed from "../../components/Dashboard/ActivityFeed";

export default function Dashboard() {
  return (
    <div className="flex min-h-screen bg-[#05070A]">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <TopNavbar />

        <main className="flex-1 p-10">

          <WelcomeBanner />

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <XPCard />
            <StreakCard />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <ChallengeCard />
            <DoubtDeskCard />
          </div>

          <div className="mt-8 grid gap-6 lg:grid-cols-2">
            <LeaderboardWidget />
            <ActivityFeed />
          </div>

        </main>

      </div>

    </div>
  );
}
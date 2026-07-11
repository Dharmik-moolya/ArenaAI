import Sidebar from "../../components/Dashboard/Sidebar";
import TopNavbar from "../../components/Dashboard/TopNavbar";
import ArenaLayout from "../../components/Arena/ArenaLayout";

export default function Arena() {
  return (
    <div className="flex min-h-screen bg-[#05070A]">

      <Sidebar />

      <div className="flex flex-1 flex-col">

        <TopNavbar />

        <main className="flex-1 p-8">

          <ArenaLayout />

        </main>

      </div>

    </div>
  );
}
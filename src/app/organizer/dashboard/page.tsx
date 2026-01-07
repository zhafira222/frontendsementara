import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import Sidebar from "./components/Sidebar";
import Topbar from "./components/Toppbar";
import StatsCards from "./components/stats-cards";
import StatsChart from "./components/stats-chart";



export default function OrganizerDashboardPage() {
  const user = getCurrentUser();

  // 🔐 Auth guard
  if (!user?.isAuthenticated) {
    redirect("/login");
  }

  if (user.role !== "organizer") {
    redirect("/");
  }

  return (
    <>
      <Sidebar />
      <main className="flex-1">
        <Topbar />
        <div className="p-6">
          <h2 className="text-2xl font-bold mb-2">
            Welcome, Organizer 👋
          </h2>

          <div className="mt-6">
            <StatsCards />
            </div>

          <StatsCards />
          
          <StatsChart />


          <p className="text-gray-600">
            Manage your events, transactions, and attendees here.
          </p>
        </div>
      </main>
    </>
  );
}
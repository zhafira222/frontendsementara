import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";

export default function OrganizerStatsPage() {
  const user = getCurrentUser();

  if (!user?.isAuthenticated) redirect("/login");
  if (user.role !== "organizer") redirect("/");

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">
        Statistics
      </h1>

      <div className="grid grid-cols-3 gap-4">
        <div className="border p-4 rounded">
          <p className="text-sm text-gray-500">Total Events</p>
          <p className="text-xl font-bold">3</p>
        </div>

        <div className="border p-4 rounded">
          <p className="text-sm text-gray-500">Transactions</p>
          <p className="text-xl font-bold">25</p>
        </div>

        <div className="border p-4 rounded">
          <p className="text-sm text-gray-500">Revenue</p>
          <p className="text-xl font-bold">Rp 7.500.000</p>
        </div>
      </div>
    </div>
  );
}
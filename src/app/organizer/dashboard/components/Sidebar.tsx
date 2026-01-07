import Link from "next/link";

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 text-white p-6">
      <h2 className="text-xl font-bold mb-6">Organizer</h2>

      <nav className="space-y-3">
        <Link href="/organizer/dashboard">Dashboard</Link>
        <Link href="/organizer/dashboard/events">My Events</Link>
        <Link href="/organizer/dashboard/transactions">Transactions</Link>
        <Link href="/organizer/dashboard/attendees">Attendees</Link>
        <Link href="/organizer/dashboard/stats">Statistics</Link>
      </nav>
    </aside>
  );
}
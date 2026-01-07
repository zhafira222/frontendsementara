export default function Topbar() {
  return (
    <header className="h-16 border-b px-6 flex items-center justify-between">
      <h1 className="font-semibold">Organizer Dashboard</h1>
      <button className="text-sm text-red-500">Logout</button>
    </header>
  );
}

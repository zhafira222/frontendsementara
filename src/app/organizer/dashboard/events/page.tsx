"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import EventTable from "./components/event-table";
import AttendeeTable from "../components/attendee-table";

export default function OrganizerEventsPage() {
  const router = useRouter();
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const userRaw = localStorage.getItem("user");

    if (!userRaw) {
      router.push("/login");
      return;
    }

    const user = JSON.parse(userRaw);

    if (!user.isAuthenticated) {
      router.push("/login");
      return;
    }

    if (user.role !== "organizer") {
      router.push("/");
      return;
    }

    // ✅ lolos guard
    setAuthorized(true);
  }, [router]);

  // ✅ BLOCK RENDER sebelum auth lolos
  if (!authorized) return null;

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">My Events</h1>
      <p className="text-muted-foreground mb-6">
        Manage events you have created
      </p>

      <EventTable />
      {/* AttendeeTable dipanggil nanti per event, jadi aman disimpan */}
    </div>
  );
}
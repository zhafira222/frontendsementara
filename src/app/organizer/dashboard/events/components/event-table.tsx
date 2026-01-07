"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Event {
  event_id: string;
  title: string;
  date: string;
  location: string;
}

export default function EventTable() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const res = await api.get<Event[]>("/organizer/events");
        setEvents(res.data);
      } catch {
        setEvents([]);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  if (loading) return <p>Loading events...</p>;
  if (events.length === 0) return <p>No events found.</p>;

  return (
    <table className="w-full border rounded-md">
      <thead>
        <tr className="border-b bg-muted">
          <th className="p-3 text-left">Event Name</th>
          <th className="p-3 text-left">Date</th>
          <th className="p-3 text-left">Location</th>
          <th className="p-3 text-left">Action</th>
        </tr>
      </thead>
      <tbody>
        {events.map((event) => (
          <tr key={event.event_id} className="border-b">
            <td className="p-3">{event.title}</td>
            <td className="p-3">
              {new Date(event.date).toLocaleDateString()}
            </td>
            <td className="p-3">{event.location}</td>
            <td className="p-3 text-blue-600 cursor-pointer">
              Edit
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

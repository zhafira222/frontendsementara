"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface Attendee {
  qty: number;
  total_price: number;
  user: {
    full_name: string;
  };
}

export default function AttendeeTable({ eventId }: { eventId: string }) {
  const [attendees, setAttendees] = useState<Attendee[]>([]);

  useEffect(() => {
    api
      .get<Attendee[]>(`/organizer/events/${eventId}/attendees`)
      .then((res) => setAttendees(res.data))
      .catch(() => setAttendees([]));
  }, [eventId]);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Attendees</CardTitle>
      </CardHeader>

      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Tickets</TableHead>
              <TableHead>Total Paid</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {attendees.map((item, index) => (
              <TableRow key={index}>
                <TableCell>{item.user.full_name}</TableCell>
                <TableCell>{item.qty}</TableCell>
                <TableCell>
                  IDR {Number(item.total_price).toLocaleString()}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}

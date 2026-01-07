"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const data = [
  { name: "Jan", transactions: 12 },
  { name: "Feb", transactions: 18 },
  { name: "Mar", transactions: 25 },
  { name: "Apr", transactions: 20 },
  { name: "May", transactions: 32 },
];

export default function StatsChart() {
  return (
    <Card className="mt-6">
      <CardHeader>
        <CardTitle>Transactions Over Time</CardTitle>
      </CardHeader>

      <CardContent className="h-[300px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="transactions"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      </CardContent>
    </Card>
  );
}

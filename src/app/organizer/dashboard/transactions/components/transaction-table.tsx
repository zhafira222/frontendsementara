"use client";

import { useEffect, useState } from "react";
import { api } from "@/lib/api";

interface Transaction {
  transaction_id: string;
  total_price: number;
  status: "pending" | "accepted" | "rejected";
  user: {
    full_name: string;
  };
  events: {
    title: string;
  };
}

export default function TransactionTable() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await api.get<Transaction[]>("/organizer/transactions");
        setTransactions(res.data);
      } catch {
        setTransactions([]);
      } finally {
        setLoading(false);
      }
    };

    fetchTransactions();
  }, []);

  const handleAccept = async (id: string) => {
    await api.patch(`/organizer/transactions/${id}/accept`);
    location.reload();
  };

  const handleReject = async (id: string) => {
    await api.patch(`/organizer/transactions/${id}/reject`);
    location.reload();
  };

  if (loading) return <p>Loading transactions...</p>;

  return (
    <div className="rounded-lg border">
      <table className="w-full text-sm">
        <thead className="bg-muted">
          <tr>
            <th className="p-3 text-left">Buyer</th>
            <th className="p-3 text-left">Event</th>
            <th className="p-3 text-left">Total</th>
            <th className="p-3 text-left">Status</th>
            <th className="p-3 text-left">Action</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((trx) => (
            <tr key={trx.transaction_id} className="border-b">
              <td className="p-3">{trx.user.full_name}</td>
              <td className="p-3">{trx.events.title}</td>
              <td className="p-3">
                IDR {Number(trx.total_price).toLocaleString()}
              </td>
              <td className="p-3 capitalize">{trx.status}</td>
              <td className="p-3 flex gap-2">
                {trx.status === "pending" && (
                  <>
                    <button
                      onClick={() => handleAccept(trx.transaction_id)}
                      className="text-green-600"
                    >
                      Accept
                    </button>
                    <button
                      onClick={() => handleReject(trx.transaction_id)}
                      className="text-red-600"
                    >
                      Reject
                    </button>
                  </>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

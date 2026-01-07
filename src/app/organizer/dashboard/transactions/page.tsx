import { redirect } from "next/navigation";
import { getCurrentUser } from "@/lib/auth";
import TransactionTable from "./components/transaction-table";

export default function OrganizerTransactionsPage() {
  const user = getCurrentUser();

  // Auth guard
  if (!user?.isAuthenticated) {
    redirect("/login");
  }

  if (user.role !== "organizer") {
    redirect("/");
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-2">Transactions</h1>
      <p className="text-muted-foreground mb-6">
        Manage ticket purchases for your events
      </p>

      <TransactionTable />
    </div>
  );
}
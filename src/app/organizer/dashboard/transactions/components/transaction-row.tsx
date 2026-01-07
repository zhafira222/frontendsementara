import StatusBadge from "./status-badge";
import { Button } from "@/components/ui/button";

type Props = {
  transaction: {
    id: string;
    buyerName: string;
    eventName: string;
    total: string;
    status: string;
  };
  onUpdateStatus: (id: string, status: string) => void;
};

export default function TransactionRow({
  transaction,
  onUpdateStatus,
}: Props) {
  return (
    <tr className="border-t">
      <td className="p-3">{transaction.buyerName}</td>
      <td className="p-3">{transaction.eventName}</td>
      <td className="p-3">{transaction.total}</td>
      <td className="p-3">
        <StatusBadge status={transaction.status} />
      </td>
      <td className="p-3 space-x-2">
        {transaction.status === "pending" && (
          <>
            <Button
              size="sm"
              onClick={() =>
                onUpdateStatus(transaction.id, "accepted")
              }
            >
              Accept
            </Button>

            <Button
              size="sm"
              variant="destructive"
              onClick={() =>
                onUpdateStatus(transaction.id, "rejected")
              }
            >
              Reject
            </Button>
          </>
        )}
      </td>
    </tr>
  );
}

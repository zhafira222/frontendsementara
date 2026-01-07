type Props = {
  status: string;
};

export default function StatusBadge({ status }: Props) {
  const base =
    "inline-block rounded-full px-3 py-1 text-xs font-medium";

  const styles: Record<string, string> = {
    pending: "bg-yellow-100 text-yellow-800",
    accepted: "bg-green-100 text-green-800",
    rejected: "bg-red-100 text-red-800",
  };

  return (
    <span className={`${base} ${styles[status]}`}>
      {status.toUpperCase()}
    </span>
  );
}

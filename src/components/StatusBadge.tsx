import type { BookingStatus } from "../types/bookingType";

type StatusBageProps = {
  status: BookingStatus;
};

const statusStyles: Record<BookingStatus, string> = {
  confirmed: "bg-emerald-50 text-emerald-700",
  completed: "bg-neutral-100 text-neutral-700",
  cancelled: "bg-red-50 text-red-600",
};

export default function StatusBadge({ status }: StatusBageProps) {
  return (
    <div
      className={`text-xs font-medium capitalize px-2.5 py-2 rounded-full ${statusStyles[status]}`}
    >
      {status}
    </div>
  );
}

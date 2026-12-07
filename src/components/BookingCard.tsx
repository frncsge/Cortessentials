import { formatTime } from "../utils/time";
import type { Booking, BookingStatus } from "../types/bookingType";

type BookingCardProps = {
  booking: Booking;
  onUpdateStatus: (id: string, status: BookingStatus) => void;
};

const statusStyles: Record<BookingStatus, string> = {
  confirmed: "bg-emerald-50 text-emerald-700",
  completed: "bg-neutral-100 text-neutral-700",
  cancelled: "bg-red-50 text-red-600",
};

export default function BookingCard({
  booking,
  onUpdateStatus,
}: BookingCardProps) {
  return (
    <div className="card p-5 space-y-6">
      {/* row 1 */}
      <div className="flex items-center justify-between gap-2">
        <p className="text-sm font-medium">
          {formatTime(booking.start_time)} – {formatTime(booking.end_time)}
          <span className="text-muted font-normal">
            {" "}
            · {booking.total_duration_minutes} min
          </span>
        </p>
        <span
          className={`text-xs font-medium capitalize px-2.5 py-2 rounded-full ${statusStyles[booking.status]}`}
        >
          {booking.status}
        </span>
      </div>

      {/* row 2 */}
      <div className="flex items-start justify-between gap-4">
        <div className="space-y-1">
          <p className="font-medium">{booking.client_name}</p>
          <p className="text-sm text-muted">
            {booking.services.map((s) => s.name).join(", ")}
          </p>
          <p className="text-sm text-muted">
            {booking.client_phone} · {booking.client_email}
          </p>
          {booking.notes && (
            <p className="text-sm text-muted italic">"{booking.notes}"</p>
          )}
        </div>
        <p className="font-medium shrink-0">₱{booking.total_price}</p>
      </div>

      {/* row 3 */}
      {booking.status === "confirmed" && (
        <div className="flex justify-end gap-2 pt-2">
          <button
            type="button"
            onClick={() => onUpdateStatus(booking.id, "cancelled")}
            className="px-3 py-1.5 text-xs font-medium rounded-lg border border-black/15 hover:bg-red-50 hover:text-red-600 hover:border-red-200 cursor-pointer transition"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onUpdateStatus(booking.id, "completed")}
            className="px-3 py-1.5 text-xs font-medium rounded-lg bg-dark text-light hover:bg-neutral-800 cursor-pointer transition"
          >
            Complete
          </button>
        </div>
      )}
    </div>
  );
}

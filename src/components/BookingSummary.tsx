import type { Service } from "../types/serviceType";
import { formatDisplayDate } from "../utils/date";
import { addMinutesToTime, formatDuration, formatTime } from "../utils/time";

type BookingSummaryProps = {
  selectedServices: Service[];
  selectedDate?: string | null;
  selectedTime?: string | null;
  ctaLabel?: string;
  onCtaClick?: () => void;
  ctaDisabled?: boolean;
};

export default function BookingSummary({
  selectedServices,
  selectedDate,
  selectedTime,
  ctaLabel,
  onCtaClick,
  ctaDisabled,
}: BookingSummaryProps) {
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = selectedServices.reduce(
    (sum, s) => sum + s.duration_minutes,
    0,
  );

  const timeRange =
    selectedTime && totalDuration > 0
      ? `${formatTime(selectedTime)} – ${formatTime(addMinutesToTime(selectedTime, totalDuration))}`
      : null;

  return (
    <div className="card p-5 space-y-4">
      <h2 className="font-display text-subheading">Booking Summary</h2>

      {selectedServices.length === 0 ? (
        <p className="text-sm text-muted">
          Select at least one service to see your summary.
        </p>
      ) : (
        <div className="space-y-2.5">
          {selectedServices.map((service) => (
            <div
              key={service.id}
              className="flex items-start justify-between gap-3 text-sm"
            >
              <div>
                <p className="font-medium">{service.name}</p>
                <p className="text-xs text-muted">
                  {formatDuration(service.duration_minutes)}
                </p>
              </div>
              <span className="font-medium tabular-nums shrink-0">
                ₱{service.price}
              </span>
            </div>
          ))}
        </div>
      )}

      {selectedDate && (
        <div className="border-t border-black/10 pt-3 space-y-1.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted">Date</span>
            <span className="font-medium text-right">
              {formatDisplayDate(selectedDate)}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-muted">Time</span>
            <span className="font-medium text-right">
              {timeRange ?? "Pick a time"}
            </span>
          </div>
        </div>
      )}

      <div className="border-t border-black/10 pt-3 flex items-center justify-between">
        <div>
          <span className="text-sm font-medium block">Total</span>
          {totalDuration > 0 && (
            <span className="text-xs text-muted">
              {formatDuration(totalDuration)}
            </span>
          )}
        </div>
        <span className="text-subheading font-semibold tabular-nums">
          ₱{totalPrice}
        </span>
      </div>

      {ctaLabel && onCtaClick && (
        <button
          type="button"
          onClick={onCtaClick}
          disabled={ctaDisabled}
          className="btn-primary w-full text-sm"
        >
          {ctaLabel}
        </button>
      )}
    </div>
  );
}

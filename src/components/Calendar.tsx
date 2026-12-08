import { LuChevronLeft, LuChevronRight } from "react-icons/lu";
import { toDateString } from "../utils/date";

type CalendarProps = {
  currentMonth: Date;
  selectedDate: string;
  onMonthChange: (date: Date) => void;
  onSelectDate: (date: string) => void;
  highlightedDates: Set<string>;
  mutedDates?: Set<string>;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar({
  currentMonth,
  selectedDate,
  onMonthChange,
  onSelectDate,
  highlightedDates,
  mutedDates,
}: CalendarProps) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const startDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const todayStr = toDateString(new Date());

  const monthLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="card p-4 max-w-sm">
      {/* calendar's header */}
      <div className="flex items-center mb-4 gap-2 justify-between">
        <h2 className="font-display text-subheading">{monthLabel}</h2>

        <div className="flex items-center gap-1">
          <button
            type="button"
            aria-label="Previous month"
            className="p-2 rounded-lg hover:bg-neutral-100 cursor-pointer transition"
            onClick={() => onMonthChange(new Date(year, month - 1, 1))}
          >
            <LuChevronLeft size={18} />
          </button>
          <button
            type="button"
            aria-label="Next month"
            className="p-2 rounded-lg hover:bg-neutral-100 cursor-pointer transition"
            onClick={() => onMonthChange(new Date(year, month + 1, 1))}
          >
            <LuChevronRight size={18} />
          </button>
        </div>
      </div>

      {/* calendar's weekday labels */}
      <div className="grid grid-cols-7 text-center text-sm font-medium text-muted">
        {WEEKDAYS.map((day) => (
          <div key={day}>{day}</div>
        ))}
      </div>

      {/* Days of the calendar */}
      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: startDayOfWeek }).map((_, index) => (
          <div key={`empty-${index}`} />
        ))}
        {Array.from({ length: daysInMonth }, (_, index) => index + 1).map(
          (day) => {
            const dateStr = toDateString(new Date(year, month, day));
            const isSelected = dateStr === selectedDate;
            const isToday = dateStr === todayStr;
            const isHighlighted = highlightedDates.has(dateStr) ?? false;
            const isMuted = mutedDates?.has(dateStr) ?? false;

            return (
              <button
                key={day}
                type="button"
                onClick={() => onSelectDate(dateStr)}
                className={`relative aspect-square rounded-lg flex 
                    flex-col items-center justify-center 
                    cursor-pointer ${
                      isSelected
                        ? "bg-dark text-light font-medium"
                        : isToday
                          ? `border border-dark font-medium ${isMuted ? "text-neutral-400" : ""}`
                          : isMuted
                            ? "text-neutral-400 hover:bg-neutral-100"
                            : "hover:bg-neutral-100"
                    }`}
              >
                <span>{day}</span>
                <span
                  className={`absolute bottom-1.5 w-1 h-1 rounded-full mt-0.5 ${
                    isHighlighted
                      ? isSelected
                        ? "bg-light"
                        : "bg-dark"
                      : "opacity-0"
                  }`}
                />
              </button>
            );
          },
        )}
      </div>
    </div>
  );
}

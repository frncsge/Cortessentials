import { LuChevronLeft, LuChevronRight } from "react-icons/lu";

type CalendarProps = {
  currentMonth: Date;
  selectedDate: string;
  onMonthChange: (date: Date) => void;
};

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

export default function Calendar({
  currentMonth,
  selectedDate,
  onMonthChange,
}: CalendarProps) {
  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const startDayOfWeek = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const monthLabel = currentMonth.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="card p-4 max-w-lg">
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
          (day) => (
            <button
              key={day}
              className="aspect-square rounded-lg flex flex-col items-center justify-center hover:bg-neutral-100 cursor-pointer transition"
            >
              <span>{day}</span>
            </button>
          ),
        )}
      </div>
    </div>
  );
}

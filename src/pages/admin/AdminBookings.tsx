import { useEffect, useState } from "react";
import {
  toDateString,
  getMonthRange,
  formatDisplayDate,
} from "../../utils/date";
import type { Booking, BookingStatus } from "../../types/bookingType";
import { supabase } from "../../lib/supabase";
import Calendar from "../../components/Calendar";
import BookingCard from "../../components/BookingCard";

export default function AdminBookings() {
  const today = new Date();
  const [currentMonth, setCurrentMonth] = useState(
    new Date(today.getFullYear(), today.getMonth(), 1),
  );
  const [selectedDate, setSelectedDate] = useState(toDateString(today));
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBookings = async () => {
      setLoading(true);

      const { firstDay, lastDay } = getMonthRange(currentMonth);

      const { data, error } = await supabase
        .from("bookings")
        .select("*")
        .gte("booking_date", firstDay)
        .lte("booking_date", lastDay)
        .order("start_time", { ascending: true });

      if (!error && data) {
        setBookings(data);
      }

      setLoading(false);
    };

    fetchBookings();
  }, [currentMonth]);

  const selectedDateBookings = bookings.filter(
    (b) => b.booking_date === selectedDate,
  );

  const datesWithBookings = new Set(
    bookings.filter((b) => b.status !== "cancelled").map((b) => b.booking_date),
  );

  const handleMonthChange = (newMonth: Date) => {
    setCurrentMonth(newMonth);

    const isCurrentRealMonth =
      newMonth.getFullYear() === today.getFullYear() &&
      newMonth.getMonth() === today.getMonth();

    setSelectedDate(
      isCurrentRealMonth ? toDateString(today) : toDateString(newMonth),
    );
  };

  const handleUpdateStatus = async (id: string, status: BookingStatus) => {
    if (
      status === "cancelled" &&
      !window.confirm("Are you sure you want to cancel this booking?")
    ) {
      return;
    }

    if (
      status === "completed" &&
      !window.confirm(
        "Are you sure you want to mark this booking as completed?",
      )
    ) {
      return;
    }

    const { error } = await supabase
      .from("bookings")
      .update({ status })
      .eq("id", id);

    if (!error) {
      setBookings((prev) =>
        prev.map((b) => (b.id === id ? { ...b, status } : b)),
      );
    }
  };

  return (
    <div className="space-y-6">
      <h1 className="font-display text-heading">Bookings</h1>

      <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 items-start">
        <Calendar
          currentMonth={currentMonth}
          selectedDate={selectedDate}
          onMonthChange={handleMonthChange}
          onSelectDate={setSelectedDate}
          highlightedDates={datesWithBookings}
        />

        {/* selected day's bookings */}
        <section className="space-y-4">
          <div className="flex items-baseline justify-between">
            <h2 className="font-display text-subheading">
              {formatDisplayDate(selectedDate)}
            </h2>
            <span className="text-muted">
              {selectedDateBookings.length}{" "}
              {selectedDateBookings.length === 1 ? "Booking" : "Bookings"}
            </span>
          </div>

          {loading ? (
            <p className="text-sm text-muted">Loading bookings...</p>
          ) : selectedDateBookings.length === 0 ? (
            <div className="card p-8 text-center text-muted">
              No bookings for this day.
            </div>
          ) : (
            <div className="space-y-3">
              {selectedDateBookings.map((booking) => (
                <BookingCard
                  key={booking.id}
                  booking={booking}
                  onUpdateStatus={handleUpdateStatus}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

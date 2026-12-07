import { useEffect, useState } from "react";
import { toDateString, getMonthRange } from "../../utils/date";
import type { Booking } from "../../types/bookingType";
import { supabase } from "../../lib/supabase";
import Calendar from "../../components/Calendar";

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

  return (
    <div>
      <Calendar
        currentMonth={currentMonth}
        selectedDate={selectedDate}
        onMonthChange={setCurrentMonth}
      />
    </div>
  );
}

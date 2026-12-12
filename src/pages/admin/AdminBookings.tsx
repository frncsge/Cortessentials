import { useEffect, useState } from "react";
import { getMonthRange, formatDisplayDate } from "../../utils/date";
import type { Booking, BookingStatus } from "../../types/bookingType";
import type { Service } from "../../types/serviceType";
import { supabase } from "../../lib/supabase";
import Calendar from "../../components/Calendar";
import BookingCard from "../../components/BookingCard";
import Modal from "../../components/Modal";
import EditBookingForm, {
  type UpdateBookingPayload,
} from "../../components/EditBookingForm";
import { useCalendar } from "../../hooks/useCalendar";

export default function AdminBookings() {
  const { currentMonth, selectedDate, handleMonthChange, setSelectedDate } =
    useCalendar();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [editingBooking, setEditingBooking] = useState<Booking | null>(null);

  useEffect(() => {
    const fetchServices = async () => {
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (!error && data) {
        setServices(data);
      }
    };

    fetchServices();
  }, []);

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

  const handleUpdateBooking = async (payload: UpdateBookingPayload) => {
    if (!editingBooking) return;

    const { data, error } = await supabase
      .from("bookings")
      .update(payload)
      .eq("id", editingBooking.id)
      .select()
      .single();

    if (!error && data) {
      const { firstDay, lastDay } = getMonthRange(currentMonth);
      const isInCurrentMonth =
        data.booking_date >= firstDay && data.booking_date <= lastDay;

      setBookings((prev) => {
        if (!isInCurrentMonth) {
          return prev.filter((b) => b.id !== editingBooking.id);
        }

        return prev
          .map((b) => (b.id === editingBooking.id ? data : b))
          .sort((a, b) => a.start_time.localeCompare(b.start_time));
      });

      setEditingBooking(null);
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
                  onEdit={setEditingBooking}
                />
              ))}
            </div>
          )}
        </section>
      </div>

      <Modal
        isOpen={!!editingBooking}
        onClose={() => setEditingBooking(null)}
        title="Edit Booking"
      >
        {editingBooking && (
          <EditBookingForm
            booking={editingBooking}
            services={services}
            onSubmit={handleUpdateBooking}
            onCancel={() => setEditingBooking(null)}
          />
        )}
      </Modal>
    </div>
  );
}

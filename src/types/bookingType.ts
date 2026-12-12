export type BookedService = {
  id: string;
  name: string;
  price: number;
  duration: number;
};

export type BookingStatus = "confirmed" | "completed" | "cancelled";

export type Booking = {
  id: string;
  booking_date: string; // "YYYY-MM-DD"
  start_time: string; // "HH:MM:SS"
  end_time: string; // "HH:MM:SS"
  services: BookedService[];
  total_duration_minutes: number;
  total_price: number;
  client_name: string;
  client_phone: string;
  client_email: string;
  notes: string | null;
  status: BookingStatus;
};

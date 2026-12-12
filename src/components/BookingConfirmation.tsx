import { Link } from "react-router";
import { LuCheck } from "react-icons/lu";
import type { Service } from "../types/serviceType";
import { MESSENGER_URL } from "../constants/links";
import BookingSummary from "./BookingSummary";

type BookingConfirmationProps = {
  clientName: string;
  selectedServices: Service[];
  selectedDate: string;
  selectedTime: string;
  onBookAnother: () => void;
};

export default function BookingConfirmation({
  clientName,
  selectedServices,
  selectedDate,
  selectedTime,
  onBookAnother,
}: BookingConfirmationProps) {
  return (
    <div className="max-w-lg mx-auto space-y-6 py-2">
      <div className="text-center space-y-2">
        <div className="w-12 h-12 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center mx-auto">
          <LuCheck size={24} />
        </div>
        <h1 className="font-display text-heading">You're booked!</h1>
        <p className="text-sm text-muted">
          See you soon, {clientName}. Screenshot your booking summary below for
          reference.
        </p>
      </div>

      <BookingSummary
        selectedServices={selectedServices}
        selectedDate={selectedDate}
        selectedTime={selectedTime}
      />

      <div className="card p-4 text-sm text-muted space-y-1">
        <p className="font-medium text-dark">Need to reschedule or cancel?</p>
        <p>
          Send us a message on{" "}
          <a
            href={MESSENGER_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-dark underline font-medium"
          >
            Messenger
          </a>{" "}
          so we can update your slot.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <Link to="/" className="btn-primary flex-1 text-sm">
          Back to Home
        </Link>
        <button
          type="button"
          onClick={onBookAnother}
          className="btn-outline flex-1 text-sm"
        >
          Book Another
        </button>
      </div>
    </div>
  );
}

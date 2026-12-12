import { useEffect, useState } from "react";
import { Link } from "react-router";
import { LuArrowLeft, LuCheck } from "react-icons/lu";
import { supabase } from "../lib/supabase";
import type { Service } from "../types/serviceType";
import BookingServiceStep from "../components/BookingServiceStep";
import BookingSummary from "../components/BookingSummary";

const STEPS = [
  { num: 1, label: "Services" },
  { num: 2, label: "Date & Time" },
  { num: 3, label: "Details" },
] as const;

export default function Book() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [services, setServices] = useState<Service[]>([]);
  const [loadingServices, setLoadingServices] = useState(true);
  const [selectedServiceIds, setSelectedServiceIds] = useState<string[]>([]);

  useEffect(() => {
    const fetchServices = async () => {
      setLoadingServices(true);
      const { data, error } = await supabase
        .from("services")
        .select("*")
        .eq("is_active", true)
        .order("sort_order", { ascending: true })
        .order("created_at", { ascending: true });

      if (!error && data) {
        setServices(data);
      }

      setLoadingServices(false);
    };

    fetchServices();
  }, []);

  const handleToggleService = (id: string) => {
    setSelectedServiceIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const selectedServices = services.filter((s) =>
    selectedServiceIds.includes(s.id),
  );
  const totalPrice = selectedServices.reduce((sum, s) => sum + s.price, 0);
  const totalDuration = selectedServices.reduce(
    (sum, s) => sum + s.duration_minutes,
    0,
  );

  return (
    <div className="min-h-svh bg-neutral-50 pb-28 lg:pb-12">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b surface">
        <div className="max-w-5xl mx-auto px-page h-16 flex items-center">
          <Link
            to="/"
            className="flex items-center gap-2 text-muted hover:text-dark transition"
          >
            <LuArrowLeft size={18} />
            <span className="font-display text-subheading font-bold text-dark">
              CORTEssentials
            </span>
          </Link>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-5xl mx-auto px-page py-8 space-y-8">
        {/* Stepper */}
        <nav
          aria-label="Booking progress"
          className="max-w-lg mx-auto flex items-start"
        >
          {STEPS.map((s, idx) => {
            const done = step > s.num;
            const current = step === s.num;

            return (
              <div
                key={s.num}
                className={`flex items-start ${idx < STEPS.length - 1 ? "flex-1" : ""}`}
              >
                <button
                  type="button"
                  disabled={s.num > step}
                  onClick={() => s.num < step && setStep(s.num)}
                  className={`flex flex-col items-center gap-1.5 shrink-0 ${
                    s.num < step ? "cursor-pointer" : "cursor-default"
                  }`}
                >
                  <span
                    className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition ${
                      current || done
                        ? "bg-dark text-light"
                        : "bg-white border border-black/20 text-muted"
                    }`}
                  >
                    {done ? <LuCheck size={15} /> : s.num}
                  </span>
                  <span
                    className={`text-xs whitespace-nowrap ${
                      current || done
                        ? "font-medium text-dark"
                        : "text-muted"
                    }`}
                  >
                    {s.label}
                  </span>
                </button>

                {idx < STEPS.length - 1 && (
                  <div
                    className={`flex-1 h-0.5 mt-4 mx-2 sm:mx-3 transition-colors ${
                      done ? "bg-dark" : "bg-black/15"
                    }`}
                  />
                )}
              </div>
            );
          })}
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6 items-start">
          <div>
            {step === 1 && (
              <BookingServiceStep
                services={services}
                selectedIds={selectedServiceIds}
                loading={loadingServices}
                onToggle={handleToggleService}
              />
            )}

            {step === 2 && (
              <div className="card p-6 space-y-4">
                <h2 className="font-display text-subheading">
                  Step 2: Date & Time (Coming Next)
                </h2>
                <p className="text-sm text-muted">
                  Ready to build the calendar and available time slots for your{" "}
                  {totalDuration}-minute session.
                </p>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="btn-outline text-sm"
                >
                  ← Back to Services
                </button>
              </div>
            )}
          </div>

          {/* Desktop Sticky Summary */}
          <aside className="hidden lg:block lg:sticky lg:top-24">
            <BookingSummary
              selectedServices={selectedServices}
              ctaLabel={step === 1 ? "Continue to Date & Time →" : undefined}
              onCtaClick={() => setStep(2)}
              ctaDisabled={selectedServices.length === 0}
            />
          </aside>
        </div>
      </main>

      {/* Mobile Sticky Bottom Bar */}
      {step === 1 && (
        <div className="lg:hidden fixed inset-x-0 bottom-0 z-30 border-t surface px-page py-3.5 flex items-center justify-between gap-4">
          <div>
            <p className="font-semibold tabular-nums">₱{totalPrice}</p>
            <p className="text-xs text-muted">
              {selectedServices.length}{" "}
              {selectedServices.length === 1 ? "service" : "services"} ·{" "}
              {totalDuration} min
            </p>
          </div>
          <button
            type="button"
            disabled={selectedServices.length === 0}
            onClick={() => setStep(2)}
            className="btn-primary text-sm"
          >
            Continue →
          </button>
        </div>
      )}
    </div>
  );
}

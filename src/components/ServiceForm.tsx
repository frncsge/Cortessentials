import { useState } from "react";
import type { Service, ServicePayload } from "../types/serviceType";

type ServiceFormProps = {
  initialValues?: Service | null;
  onSubmit: (payload: ServicePayload) => Promise<void>;
  onCancel: () => void;
};

export default function ServiceForm({
  initialValues,
  onSubmit,
  onCancel,
}: ServiceFormProps) {
  const [name, setName] = useState(initialValues?.name ?? "");
  const [price, setPrice] = useState(
    initialValues ? String(initialValues.price) : "",
  );
  const [duration, setDuration] = useState(
    initialValues ? String(initialValues.duration_minutes) : "30",
  );
  const [isActive, setIsActive] = useState(initialValues?.is_active ?? true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const trimmedName = name.trim();
    const parsedPrice = Number(price);
    const parsedDuration = Number(duration);

    if (!trimmedName) {
      setError("Service name is required.");
      return;
    }

    if (price === "" || Number.isNaN(parsedPrice) || parsedPrice < 0) {
      setError("Please enter a valid price (0 or higher).");
      return;
    }

    if (
      duration === "" ||
      !Number.isInteger(parsedDuration) ||
      parsedDuration <= 0
    ) {
      setError("Duration must be a whole number greater than 0.");
      return;
    }

    setSaving(true);
    setError(null);

    try {
      await onSubmit({
        name: trimmedName,
        price: parsedPrice,
        duration_minutes: parsedDuration,
        is_active: isActive,
      });
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 pt-4">
      <div className="space-y-1">
        <label htmlFor="service-name" className="block text-sm font-medium">
          Service Name
        </label>
        <input
          id="service-name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. CORTE (Haircut)"
          className="input-field text-base sm:text-sm"
        />
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="space-y-1">
          <label htmlFor="service-price" className="block text-sm font-medium">
            Price (₱)
          </label>
          <input
            id="service-price"
            type="number"
            min="0"
            step="any"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            placeholder="129"
            className="input-field text-base sm:text-sm"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="service-duration"
            className="block text-sm font-medium"
          >
            Duration (min)
          </label>
          <input
            id="service-duration"
            type="number"
            min="5"
            step="5"
            value={duration}
            onChange={(e) => setDuration(e.target.value)}
            placeholder="45"
            className="input-field text-base sm:text-sm"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm cursor-pointer">
        <input
          type="checkbox"
          checked={isActive}
          onChange={(e) => setIsActive(e.target.checked)}
          className="accent-dark w-4 h-4 cursor-pointer"
        />
        Available for booking
      </label>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <div className="flex justify-end gap-2 pt-2">
        <button
          type="button"
          onClick={onCancel}
          disabled={saving}
          className="btn-outline text-sm hover:bg-red-50! hover:text-red-600! hover:border-red-200!"
        >
          Cancel
        </button>
        <button type="submit" disabled={saving} className="btn-primary text-sm">
          {saving
            ? "Saving..."
            : initialValues
              ? "Save Changes"
              : "Add Service"}
        </button>
      </div>
    </form>
  );
}

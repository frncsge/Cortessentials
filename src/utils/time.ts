export function formatTime(time: string): string {
  const [hourStr, minute] = time.split(":");
  const hour = Number(hourStr);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minute} ${period}`;
}

export function timeToMinutes(time: string): number {
  const [hourStr, minuteStr] = time.split(":");
  return Number(hourStr) * 60 + Number(minuteStr);
}

export function minutesToTime(totalMinutes: number): string {
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;
  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}`;
}

export function addMinutesToTime(time: string, minutesToAdd: number): string {
  return minutesToTime(timeToMinutes(time) + minutesToAdd);
}

export type BusyRange = {
  start_time: string;
  end_time: string;
};

type GenerateSlotsParams = {
  openTime: string;
  closeTime: string;
  durationMinutes: number;
  busyRanges: BusyRange[];
  isToday: boolean;
  intervalMinutes?: number;
};

export function generateAvailableSlots({
  openTime,
  closeTime,
  durationMinutes,
  busyRanges,
  isToday,
  intervalMinutes = 30,
}: GenerateSlotsParams): string[] {
  if (durationMinutes <= 0) return [];

  const openMinutes = timeToMinutes(openTime);
  const closeMinutes = timeToMinutes(closeTime);
  const now = new Date();
  const nowMinutes = now.getHours() * 60 + now.getMinutes();

  const parsedBusy = busyRanges.map((range) => ({
    start: timeToMinutes(range.start_time),
    end: timeToMinutes(range.end_time),
  }));

  const slots: string[] = [];

  for (
    let start = openMinutes;
    start + durationMinutes <= closeMinutes;
    start += intervalMinutes
  ) {
    if (isToday && start <= nowMinutes) continue;

    const end = start + durationMinutes;
    const overlaps = parsedBusy.some(
      (busy) => start < busy.end && end > busy.start,
    );

    if (!overlaps) {
      slots.push(minutesToTime(start));
    }
  }

  return slots;
}

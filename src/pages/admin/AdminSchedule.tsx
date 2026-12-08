import Calendar from "../../components/Calendar";
import WeeklyHoursCard from "../../components/WeeklyHoursCard";
import { useCalendar } from "../../hooks/useCalendar";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import { formatDisplayDate, getMonthRange } from "../../utils/date";
import type {
  WeeklyHour,
  DateOverride,
  BlockedTime,
} from "../../types/scheduleType";

export default function AdminSchedule() {
  const { currentMonth, selectedDate, setSelectedDate, handleMonthChange } =
    useCalendar();
  const [weeklyHours, setWeeklyHours] = useState<WeeklyHour[]>([]);
  const [dateOverrides, setDateOverrides] = useState<DateOverride[]>([]);
  const [blockedTimes, setBlockedTimes] = useState<BlockedTime[]>([]);
  const [loadingWeekly, setLoadingWeekly] = useState(true);
  const [loading, setLoading] = useState(true);

  // fetch weekly hours
  useEffect(() => {
    const fetchWeeklyHours = async () => {
      const { data, error } = await supabase
        .from("weekly_hours")
        .select("*")
        .order("day_of_week", { ascending: true });

      if (!error && data) {
        setWeeklyHours(data);
      }

      setLoadingWeekly(false);
    };

    fetchWeeklyHours();
  }, []);

  // fetch date overrides and blocked times
  useEffect(() => {
    const fetchMonthSchedule = async () => {
      setLoading(true);
      const { firstDay, lastDay } = getMonthRange(currentMonth);

      const [overridesRes, blockRes] = await Promise.all([
        supabase
          .from("date_overrides")
          .select("*")
          .gte("override_date", firstDay)
          .lte("override_date", lastDay),
        supabase
          .from("blocked_times")
          .select("*")
          .gte("block_date", firstDay)
          .lte("block_date", lastDay)
          .order("start_time", { ascending: true }),
      ]);

      if (!overridesRes.error && overridesRes.data) {
        setDateOverrides(overridesRes.data);
      }

      if (!blockRes.error && blockRes.data) {
        setBlockedTimes(blockRes.data);
      }

      setLoading(false);
    };

    fetchMonthSchedule();
  }, [currentMonth]);

  const handleSaveWeeklyHours = async (updated: WeeklyHour[]) => {
    const { error } = await supabase
      .from("weekly_hours")
      .upsert(updated, { onConflict: "day_of_week" });

    if (!error) {
      setWeeklyHours(updated);
    }
  };

  const datesWithCustomSchedule = new Set([
    ...dateOverrides.map((o) => o.override_date),
    ...blockedTimes.map((b) => b.block_date),
  ]);

  return (
    <div className="space-y-6">
      <h1 className="font-display text-heading">Schedule</h1>

      <WeeklyHoursCard
        weeklyHours={weeklyHours}
        loading={loadingWeekly}
        onSave={handleSaveWeeklyHours}
      />

      <div className="grid grid-cols-1 lg:grid-cols-[360px_1fr] gap-6 items-start">
        <Calendar
          currentMonth={currentMonth}
          selectedDate={selectedDate}
          onMonthChange={handleMonthChange}
          onSelectDate={setSelectedDate}
          highlightedDates={datesWithCustomSchedule}
        />

        <section>
          <h2 className="font-display text-subheading">{formatDisplayDate(selectedDate)}</h2>
        </section>
      </div>
    </div>
  );
}

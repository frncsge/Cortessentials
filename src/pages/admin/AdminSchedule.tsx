import Calendar from "../../components/Calendar";
import WeeklyHoursCard from "../../components/WeeklyHoursCard";
import DateOverrideCard, {
  type DateOverridePayload,
} from "../../components/DateOverrideCard";
import BlockedTimesCard, {
  type BlockedTimePayload,
} from "../../components/BlockedTimesCard";
import { useCalendar } from "../../hooks/useCalendar";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabase";
import {
  formatDisplayDate,
  getMonthRange,
  toDateString,
} from "../../utils/date";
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

  const handleSaveOverride = async (payload: DateOverridePayload) => {
    const { data, error } = await supabase
      .from("date_overrides")
      .upsert(
        { override_date: selectedDate, ...payload },
        { onConflict: "override_date" },
      )
      .select()
      .single();

    if (!error && data) {
      setDateOverrides((prev) => [
        ...prev.filter((o) => o.override_date !== selectedDate),
        data,
      ]);
    }
  };

  const handleResetOverride = async () => {
    const { error } = await supabase
      .from("date_overrides")
      .delete()
      .eq("override_date", selectedDate);

    if (!error) {
      setDateOverrides((prev) =>
        prev.filter((o) => o.override_date !== selectedDate),
      );
    }
  };

  const handleAddBlockedTime = async (payload: BlockedTimePayload) => {
    const { data, error } = await supabase
      .from("blocked_times")
      .insert({ block_date: selectedDate, ...payload })
      .select()
      .single();

    if (!error && data) {
      setBlockedTimes((prev) =>
        [...prev, data].sort((a, b) =>
          a.start_time.localeCompare(b.start_time),
        ),
      );
    }
  };

  const handleDeleteBlockedTime = async (id: string) => {
    const { error } = await supabase
      .from("blocked_times")
      .delete()
      .eq("id", id);

    if (!error) {
      setBlockedTimes((prev) => prev.filter((b) => b.id !== id));
    }
  };

  const [selectedYear, selectedMonth, selectedDay] = selectedDate
    .split("-")
    .map(Number);
  const selectedDayOfWeek = new Date(
    selectedYear,
    selectedMonth - 1,
    selectedDay,
  ).getDay();
  const selectedWeeklyHour = weeklyHours.find(
    (w) => w.day_of_week === selectedDayOfWeek,
  );
  const selectedOverride = dateOverrides.find(
    (o) => o.override_date === selectedDate,
  );
  const selectedBlockedTimes = blockedTimes.filter(
    (b) => b.block_date === selectedDate,
  );

  const effectiveOpenTime = selectedOverride
    ? selectedOverride.is_closed
      ? null
      : (selectedOverride.start_time?.slice(0, 5) ?? null)
    : selectedWeeklyHour?.is_open
      ? (selectedWeeklyHour.start_time?.slice(0, 5) ?? null)
      : null;

  const effectiveCloseTime = selectedOverride
    ? selectedOverride.is_closed
      ? null
      : (selectedOverride.end_time?.slice(0, 5) ?? null)
    : selectedWeeklyHour?.is_open
      ? (selectedWeeklyHour.end_time?.slice(0, 5) ?? null)
      : null;

  const datesWithCustomSchedule = new Set([
    ...dateOverrides.map((o) => o.override_date),
    ...blockedTimes.map((b) => b.block_date),
  ]);

  const closedDates = new Set<string>();
  if (weeklyHours.length > 0) {
    const calYear = currentMonth.getFullYear();
    const calMonth = currentMonth.getMonth();
    const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

    for (let day = 1; day <= daysInMonth; day++) {
      const date = new Date(calYear, calMonth, day);
      const dateStr = toDateString(date);
      const override = dateOverrides.find((o) => o.override_date === dateStr);

      const isClosed = override
        ? override.is_closed
        : !weeklyHours.find((w) => w.day_of_week === date.getDay())?.is_open;

      if (isClosed) {
        closedDates.add(dateStr);
      }
    }
  }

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
          mutedDates={closedDates}
        />

        <section className="space-y-4">
          <h2 className="font-display text-subheading">
            {formatDisplayDate(selectedDate)}
          </h2>

          <DateOverrideCard
            key={selectedDate}
            weeklyHour={selectedWeeklyHour}
            override={selectedOverride}
            loading={loading || loadingWeekly}
            onSave={handleSaveOverride}
            onReset={handleResetOverride}
          />

          {(!closedDates.has(selectedDate) ||
            selectedBlockedTimes.length > 0) && (
            <BlockedTimesCard
              key={`blocks-${selectedDate}`}
              blockedTimes={selectedBlockedTimes}
              openTime={effectiveOpenTime}
              closeTime={effectiveCloseTime}
              loading={loading}
              onAdd={handleAddBlockedTime}
              onDelete={handleDeleteBlockedTime}
            />
          )}
        </section>
      </div>
    </div>
  );
}

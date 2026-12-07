"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { SUB_OF_THE_DAY } from "@/lib/data";
import { todayNY } from "@/lib/dates";

// The Sub of the Day must be correct on the day the visitor opens the
// page, not on the day the site was built. These components render the
// server-supplied (build-time) day first so server HTML and the first
// client render match — no hydration mismatch — then re-compute the day
// in the visitor's browser (America/New_York) after mount and correct
// it if the build date is stale. No rebuild is needed for a new day.

function useTodayNY(serverDayName: string, serverDateLabel: string) {
  const [today, setToday] = useState({
    dayName: serverDayName,
    dateLabel: serverDateLabel,
  });
  useEffect(() => {
    const t = todayNY();
    setToday((prev) =>
      prev.dayName === t.dayName && prev.dateLabel === t.dateLabel ? prev : t
    );
  }, []);
  return today;
}

function todaysItem(dayName: string) {
  return SUB_OF_THE_DAY.rotation.find((r) => r.day === dayName)?.item;
}

export function SubOfTheDayBanner({
  serverDayName,
  serverDateLabel,
}: {
  serverDayName: string;
  serverDateLabel: string;
}) {
  const { dayName, dateLabel } = useTodayNY(serverDayName, serverDateLabel);
  return (
    <section className="mt-8 rounded-lg border-2 border-accent bg-cream p-4">
      <h2 className="text-lg font-bold">
        Today&apos;s Sub of the Day — {dayName} {dateLabel}
      </h2>
      <p className="mt-1">
        <strong>{todaysItem(dayName)}</strong> — $4.99 for a 6-inch, $6.99
        as the Meal of the Day with a side and a drink, at participating
        restaurants.{" "}
        <Link
          href="/menu/sub-of-the-day"
          className="font-semibold text-brand hover:underline"
        >
          See the full week&apos;s rotation →
        </Link>
      </p>
    </section>
  );
}

export function TodaySub({
  serverDayName,
  variant,
}: {
  serverDayName: string;
  variant: "menu" | "deals";
}) {
  const [dayName, setDayName] = useState(serverDayName);
  useEffect(() => {
    const t = todayNY().dayName;
    setDayName((prev) => (prev === t ? prev : t));
  }, []);
  const item = todaysItem(dayName);
  if (variant === "deals") {
    return (
      <>
        Today ({dayName}): <strong>{item}</strong>
      </>
    );
  }
  return (
    <>
      Today: {item} ({dayName})
    </>
  );
}

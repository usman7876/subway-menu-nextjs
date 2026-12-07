// Day/date in US Eastern time (Subway US). Used for the Sub of the Day,
// whose rotation is published by day of the week in America/New_York.
//
// IMPORTANT: a value computed here inside a Server Component is the
// BUILD-TIME date for statically rendered pages. It must only ever be
// used as the first-paint fallback — components/SubOfTheDay.tsx
// re-computes the day in the visitor's browser after mount, so the
// banner stays correct every day without a rebuild.
export function todayNY(now: Date = new Date()) {
  const dayName = new Intl.DateTimeFormat("en-US", {
    timeZone: "America/New_York",
    weekday: "long",
  }).format(now);
  const dateLabel = new Intl.DateTimeFormat("en-GB", {
    timeZone: "America/New_York",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(now);
  return { dayName, dateLabel };
}

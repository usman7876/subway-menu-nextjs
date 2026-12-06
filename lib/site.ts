// Site configuration.
// No domain has been bought yet. Until one is, the default is an explicit
// placeholder and the site must NOT be presented as live on a custom domain.
export const SITE_NAME = "Subway Menu";
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "") ||
  "https://subwaymenu.example";
export const SITE_DESCRIPTION =
  "The US Subway menu — every sandwich with calories and nutrition from Subway's official October 2026 data, plus the $3.99 / $4.99 / $6.99 value menu. Independent guide; not affiliated with Subway.";
export const SITE_TAGLINE =
  "Calories, nutrition and honest prices for the US Subway menu — verified, clearly labeled, no ordering.";
export const LAST_UPDATED = "6 December 2026";
export const LAST_UPDATED_ISO = "2026-12-06";
export const EDITOR_NAME = "Muhammad Usman Ali";
export const EDITOR_ROLE = "Owner and editor of this independent menu guide";
export const DISCLAIMER =
  "Independent fan-run menu reference. Not affiliated with, endorsed by, or connected to Subway or Subway IP LLC. Menu items and nutrition data from Subway's official US sources; prices vary by location — check in-store or in the Subway app.";
export const SNAPSHOT_LABEL =
  "Subway, 165 Church St, New York, NY — checked 6 Dec 2026. Prices vary by location.";

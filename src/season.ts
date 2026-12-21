export type Season = "winter" | "spring" | "summer" | "autumn";

export const SEASONS: Season[] = ["winter", "spring", "summer", "autumn"];

/** Meteorological seasons for the northern hemisphere, indexed by month (0 = Jan). */
const NORTHERN: Season[] = [
  "winter", "winter",
  "spring", "spring", "spring",
  "summer", "summer", "summer",
  "autumn", "autumn", "autumn",
  "winter",
];

/** Time zones where the seasons are flipped. Good enough to cover most visitors. */
const SOUTHERN_ZONES = [
  "Australia/",
  "Antarctica/",
  "Pacific/Auckland",
  "Pacific/Chatham",
  "Pacific/Fiji",
  "Pacific/Noumea",
  "Pacific/Tahiti",
  "America/Argentina/",
  "America/Buenos_Aires",
  "America/Sao_Paulo",
  "America/Santiago",
  "America/Montevideo",
  "America/Asuncion",
  "Africa/Johannesburg",
  "Africa/Maputo",
  "Africa/Harare",
  "Africa/Windhoek",
  "Africa/Lusaka",
  "Africa/Gaborone",
  "Indian/Mauritius",
  "Indian/Reunion",
  "Indian/Antananarivo",
];

function isSouthernHemisphere(): boolean {
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    return SOUTHERN_ZONES.some((z) => zone.startsWith(z));
  } catch {
    return false;
  }
}

function isSeason(value: string | null | undefined): value is Season {
  return !!value && (SEASONS as string[]).includes(value);
}

/**
 * The season for this visitor, from their own clock and time zone.
 * `?season=winter` (or spring/summer/autumn) in the URL overrides it, for previews.
 */
export function detectSeason(now: Date = new Date()): Season {
  try {
    const override = new URLSearchParams(window.location.search).get("season");
    if (isSeason(override)) return override;
  } catch {
    /* no URL access: fall through to the date */
  }

  const month = now.getMonth();
  const shifted = isSouthernHemisphere() ? (month + 6) % 12 : month;
  return NORTHERN[shifted];
}

/** Browser toolbar colors per season and light/dark theme. Mirrors --paper in global.css. */
export const PAPER: Record<Season, { light: string; dark: string }> = {
  winter: { light: "#edf2f6", dark: "#141a20" },
  spring: { light: "#f4f2e6", dark: "#191c16" },
  summer: { light: "#f7efdc", dark: "#122020" },
  autumn: { light: "#f3ecdf", dark: "#1c1915" },
};

export function currentSeason(): Season {
  const value = document.documentElement.getAttribute("data-season");
  return isSeason(value) ? value : detectSeason();
}

export function applySeason(season: Season = detectSeason()): Season {
  document.documentElement.setAttribute("data-season", season);
  return season;
}

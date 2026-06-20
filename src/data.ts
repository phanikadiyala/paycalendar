import raw from "./paycalendar.json";
import type { DayInfo, PayPeriodRecord, RegionCalendar } from "./types";

const records = raw as PayPeriodRecord[];

function toDateKey(value: string): string | null {
  if (!value) return null;
  const [m, d, y] = value.split("/").map(Number);
  if (!m || !d || !y) return null;
  return `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
}

function mergeFlag(map: RegionCalendar, key: string | null, apply: (info: DayInfo) => void) {
  if (!key) return;
  const info = map.get(key) ?? {};
  apply(info);
  map.set(key, info);
}

export function buildRegionCalendars(): Map<string, RegionCalendar> {
  const calendars = new Map<string, RegionCalendar>();

  for (const record of records) {
    const region = record.Region;
    if (!calendars.has(region)) calendars.set(region, new Map());
    const map = calendars.get(region)!;

    mergeFlag(map, toDateKey(record["Begin Date"]), (info) => {
      info.periodStart = record["PP#"];
    });
    mergeFlag(map, toDateKey(record["End Date"]), (info) => {
      info.periodEnd = true;
      if (toDateKey(record["Quarter End"]) === toDateKey(record["End Date"])) {
        info.quarterEnd = true;
      }
    });
    mergeFlag(map, toDateKey(record["Pay View"]), (info) => {
      info.payViewable = true;
    });
    mergeFlag(map, toDateKey(record["Pay Date"]), (info) => {
      info.payDay = true;
    });
    mergeFlag(map, toDateKey(record.Holiday), (info) => {
      info.holiday = true;
    });
    mergeFlag(map, toDateKey(record["Closure Day"]), (info) => {
      info.closureDay = true;
    });
    mergeFlag(map, toDateKey(record["Timekeeping Close"]), (info) => {
      info.timeClose = true;
    });
    mergeFlag(map, toDateKey(record["Early Timekeeping Close"]), (info) => {
      info.earlyTimeClose = true;
    });
  }

  return calendars;
}

export function regionDisplayName(region: string): string {
  const overrides: Record<string, string> = {
    it: "IT",
    po: "PO",
  };
  if (overrides[region]) return overrides[region];
  return region
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

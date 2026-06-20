import { buildMonthWeeks } from "./calendarGrid";
import type { RegionCalendar } from "./types";

const WEEKDAYS = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];
const MONTH_NAMES = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

function dayClassName(flags: ReturnType<RegionCalendar["get"]>): string {
  if (!flags) return "";
  if (flags.quarterEnd) return "day-quarter-end";
  if (flags.periodStart) return "day-period-start";
  if (flags.periodEnd) return "day-period-end";
  if (flags.payDay) return "day-pay-day";
  if (flags.payViewable) return "day-pay-viewable";
  if (flags.timeClose) return "day-time-close";
  if (flags.earlyTimeClose) return "day-early-time-close";
  return "";
}

export default function MonthCard({
  year,
  monthIndex,
  calendar,
}: {
  year: number;
  monthIndex: number;
  calendar: RegionCalendar;
}) {
  const weeks = buildMonthWeeks(year, monthIndex);

  return (
    <div className="month-card">
      <h3 className="month-title">{MONTH_NAMES[monthIndex]}</h3>
      <div className="month-grid">
        <div className="month-row month-header">
          <div className="pp-cell">PP#</div>
          {WEEKDAYS.map((wd) => (
            <div className="weekday-cell" key={wd}>
              {wd}
            </div>
          ))}
        </div>
        {weeks.map((week, weekIndex) => {
          const ppStart = week.find((d) => d.inMonth && calendar.get(d.dateKey)?.periodStart)
            ?.dateKey;
          const ppNumber = ppStart ? calendar.get(ppStart)?.periodStart : undefined;
          return (
            <div className="month-row" key={weekIndex} data-striped={weekIndex % 2 === 0}>
              <div className="pp-cell">{ppNumber ? `#${ppNumber}` : ""}</div>
              {week.map((day) => {
                const flags = day.inMonth ? calendar.get(day.dateKey) : undefined;
                const cls = dayClassName(flags);
                return (
                  <div
                    className={`day-cell ${day.inMonth ? "" : "day-outside"} ${cls}`}
                    key={day.dateKey}
                  >
                    <span
                      className={
                        flags?.holiday
                          ? "day-number underline-holiday"
                          : flags?.closureDay
                            ? "day-number underline-closure"
                            : "day-number"
                      }
                    >
                      {day.date.getDate()}
                    </span>
                  </div>
                );
              })}
            </div>
          );
        })}
      </div>
    </div>
  );
}

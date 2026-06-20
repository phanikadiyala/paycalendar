import { useMemo, useState } from "react";
import { buildRegionCalendars, regionDisplayName } from "./data";
import Legend from "./Legend";
import MonthCard from "./MonthCard";
import "./App.css";

const YEAR = 2026;

function App() {
  const calendars = useMemo(() => buildRegionCalendars(), []);
  const regions = useMemo(
    () => Array.from(calendars.keys()).sort((a, b) => regionDisplayName(a).localeCompare(regionDisplayName(b))),
    [calendars],
  );
  const [region, setRegion] = useState(regions[0] ?? "colorado");

  const calendar = calendars.get(region) ?? new Map();

  return (
    <div className="page">
      <header className="page-header">
        <div>
          <h1>{regionDisplayName(region)} {YEAR} Pay Calendar</h1>
          <label className="region-label" htmlFor="region-select">
            ORGANIZATION
          </label>
          <select
            id="region-select"
            className="region-select"
            value={region}
            onChange={(e) => setRegion(e.target.value)}
          >
            {regions.map((r) => (
              <option value={r} key={r}>
                {regionDisplayName(r)}
              </option>
            ))}
          </select>
        </div>
      </header>

      <Legend />

      <div className="months-grid">
        {Array.from({ length: 12 }, (_, monthIndex) => (
          <MonthCard key={monthIndex} year={YEAR} monthIndex={monthIndex} calendar={calendar} />
        ))}
      </div>
    </div>
  );
}

export default App;

const swatches = [
  { label: "Pay period start", className: "swatch-fill swatch-period-start" },
  { label: "Pay period end", className: "swatch-fill swatch-period-end" },
  { label: "Pay viewable", className: "swatch-fill swatch-pay-viewable" },
  { label: "Pay day", className: "swatch-fill swatch-pay-day" },
  { label: "Holiday", className: "swatch-dash swatch-holiday" },
  { label: "KP closed", className: "swatch-dash swatch-closure" },
  { label: "Time close", className: "swatch-fill swatch-time-close" },
  { label: "Early time close", className: "swatch-fill swatch-early-time-close" },
];

export default function Legend() {
  return (
    <div className="legend">
      <div className="legend-row">
        {swatches.map((s) => (
          <span className="legend-item" key={s.label}>
            <span className={s.className} />
            {s.label}
          </span>
        ))}
      </div>
      <div className="legend-row">
        <span className="legend-item">
          <span className="swatch-fill swatch-quarter-end" />
          Quarter and pay period end
        </span>
      </div>
    </div>
  );
}

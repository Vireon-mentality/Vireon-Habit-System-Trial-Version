import React, { useMemo, useState, useId } from 'react';

export interface RadarHabitStat {
  id: string;
  name: string;
  pct: number;
  complete: number;
  due: number;
}

interface HabitRadarChartProps {
  items: RadarHabitStat[];
  monthName: string;
  year: number;
  target: number;
}

const truncateLabel = (text: string, maxLen: number) =>
  text.length > maxLen ? `${text.slice(0, maxLen - 1).trimEnd()}…` : text;

const RINGS = [25, 50, 75, 100];

const HabitRadarChartComponent: React.FC<HabitRadarChartProps> = ({
  items,
  monthName,
  year,
  target,
}) => {
  const chartId = useId();
  const [hoverIdx, setHoverIdx] = useState<number | null>(null);
  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const count = items.length;
  const activeIdx = selectedIdx !== null && selectedIdx < count ? selectedIdx : hoverIdx !== null && hoverIdx < count ? hoverIdx : null;
  const activeItem = activeIdx !== null ? items[activeIdx] : null;

  // Responsive coordinate space with ample room for perimeter labels
  const svgW = 460;
  const svgH = 310;
  const cx = svgW / 2;
  const cy = svgH / 2 + 4;
  const radius = 92;

  const geometry = useMemo(() => {
    if (count === 0) return null;

    const angleFor = (i: number) => -Math.PI / 2 + (i * 2 * Math.PI) / count;
    const maxChars = count >= 8 ? 12 : count >= 6 ? 14 : 17;

    const axes = items.map((item, i) => {
      const angle = angleFor(i);
      const cos = Math.cos(angle);
      const sin = Math.sin(angle);

      const outerX = cx + radius * cos;
      const outerY = cy + radius * sin;

      const valueRatio = item.due > 0 ? Math.min(100, Math.max(0, item.pct)) / 100 : 0;
      const valX = cx + radius * valueRatio * cos;
      const valY = cy + radius * valueRatio * sin;

      const labelDist = radius + (Math.abs(sin) > 0.8 ? 24 : 20);
      const labelX = cx + labelDist * cos;
      const labelY = cy + labelDist * sin;

      let textAnchor: 'start' | 'middle' | 'end' = 'middle';
      if (cos > 0.28) textAnchor = 'start';
      else if (cos < -0.28) textAnchor = 'end';

      let yAdjust = 0;
      if (sin < -0.75) yAdjust = -10;
      else if (sin > 0.75) yAdjust = 10;
      else yAdjust = -2;

      return {
        item,
        index: i,
        angle,
        outerX,
        outerY,
        valX,
        valY,
        labelX,
        labelY: labelY + yAdjust,
        textAnchor,
        shortName: truncateLabel(item.name, maxChars),
        meetsTarget: item.due > 0 && item.pct >= target,
      };
    });

    const ringPolygons = RINGS.map((ringPct) => {
      const r = (ringPct / 100) * radius;
      if (count < 3) {
        return { ringPct, r, pointsStr: '' };
      }
      const pts = axes
        .map((a) => `${(cx + r * Math.cos(a.angle)).toFixed(2)},${(cy + r * Math.sin(a.angle)).toFixed(2)}`)
        .join(' ');
      return { ringPct, r, pointsStr: pts };
    });

    const polygonPoints =
      count >= 3 ? axes.map((a) => `${a.valX.toFixed(2)},${a.valY.toFixed(2)}`).join(' ') : '';

    return { axes, ringPolygons, polygonPoints };
  }, [items, count, target, cx, cy, radius]);

  const handleToggleSelect = (idx: number) => {
    setSelectedIdx((prev) => (prev === idx ? null : idx));
  };

  return (
    <div className="habit-radar-section">
      <div className="radar-head">
        <div className="radar-title-group">
          <span className="radar-kicker">HABIT RADAR</span>
          {activeItem ? (
            <span className="radar-live-stat">
              <b>{activeItem.name}</b>:{' '}
              {activeItem.due > 0 ? (
                <>
                  <span className="live-stat-pct">{activeItem.pct}%</span> ({activeItem.complete}/{activeItem.due} due)
                  {activeItem.pct >= target && <span className="live-target-badge met">Target met</span>}
                </>
              ) : (
                <span className="live-stat-empty">No due occurrences yet</span>
              )}
            </span>
          ) : (
            <span className="radar-subtitle">
              {monthName} {year} · Tap or hover axis
            </span>
          )}
        </div>
      </div>

      {count === 0 ? (
        <div className="radar-empty-state">
          Add habits to visualize your monthly consistency balance.
        </div>
      ) : (
        <div className="radar-canvas-wrap" onMouseLeave={() => setHoverIdx(null)}>
          <svg
            viewBox={`0 0 ${svgW} ${svgH}`}
            className="habit-radar-svg"
            role="img"
            aria-label={`Habit performance radar chart for ${monthName} ${year} across ${count} active habit${count === 1 ? '' : 's'}`}
          >
            <defs>
              <radialGradient id={`radarFill-${chartId}`} cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="#f4b400" stopOpacity="0.16" />
                <stop offset="65%" stopColor="#f4b400" stopOpacity="0.28" />
                <stop offset="100%" stopColor="#f4b400" stopOpacity="0.34" />
              </radialGradient>
              <filter id={`radarGlow-${chartId}`} x="-25%" y="-25%" width="150%" height="150%">
                <feGaussianBlur stdDeviation="2.6" result="blur" />
                <feComposite in="SourceGraphic" in2="blur" operator="over" />
              </filter>
            </defs>

            {/* Concentric rings (polygons for >=3 habits, circles for 1-2 habits) */}
            {geometry?.ringPolygons.map(({ ringPct, r, pointsStr }) =>
              count >= 3 ? (
                <polygon
                  key={ringPct}
                  points={pointsStr}
                  className={`radar-grid-ring ${ringPct === 100 ? 'outer' : ''}`}
                />
              ) : (
                <circle
                  key={ringPct}
                  cx={cx}
                  cy={cy}
                  r={r}
                  className={`radar-grid-ring ${ringPct === 100 ? 'outer' : ''}`}
                />
              )
            )}

            {/* Axis spokes */}
            {geometry?.axes.map((a) => (
              <line
                key={`spoke-${a.item.id}`}
                x1={cx}
                y1={cy}
                x2={a.outerX}
                y2={a.outerY}
                className={`radar-spoke ${activeIdx === a.index ? 'active' : ''}`}
              />
            ))}

            {/* Percentage scale markers along 12 o'clock spoke */}
            {RINGS.map((ringPct) => {
              const y = cy - (ringPct / 100) * radius;
              return (
                <text key={`scale-${ringPct}`} x={cx + 5} y={y - 3} className="radar-scale-label">
                  {ringPct}%
                </text>
              );
            })}

            {/* Data visualization shape */}
            {count >= 3 && geometry && (
              <polygon
                points={geometry.polygonPoints}
                fill={`url(#radarFill-${chartId})`}
                stroke="#f4b400"
                strokeWidth="2.3"
                strokeLinejoin="round"
                filter={`url(#radarGlow-${chartId})`}
                className="radar-data-polygon"
              />
            )}

            {count === 2 && geometry && (
              <g filter={`url(#radarGlow-${chartId})`}>
                <line
                  x1={geometry.axes[0].valX}
                  y1={geometry.axes[0].valY}
                  x2={geometry.axes[1].valX}
                  y2={geometry.axes[1].valY}
                  stroke="#f4b400"
                  strokeWidth="7"
                  strokeOpacity="0.24"
                  strokeLinecap="round"
                />
                <line
                  x1={geometry.axes[0].valX}
                  y1={geometry.axes[0].valY}
                  x2={geometry.axes[1].valX}
                  y2={geometry.axes[1].valY}
                  stroke="#f4b400"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </g>
            )}

            {count === 1 && geometry && (
              <g filter={`url(#radarGlow-${chartId})`}>
                <line
                  x1={cx}
                  y1={cy}
                  x2={geometry.axes[0].valX}
                  y2={geometry.axes[0].valY}
                  stroke="#f4b400"
                  strokeWidth="8"
                  strokeOpacity="0.25"
                  strokeLinecap="round"
                />
                <line
                  x1={cx}
                  y1={cy}
                  x2={geometry.axes[0].valX}
                  y2={geometry.axes[0].valY}
                  stroke="#f4b400"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <circle cx={cx} cy={cy} r="3" fill="#f4b400" opacity="0.65" />
              </g>
            )}

            {/* Interactive axis points & labels */}
            {geometry?.axes.map((a) => {
              const isActive = activeIdx === a.index;
              const pctText = a.item.due > 0 ? `${a.item.pct}%` : '—';

              return (
                <g
                  key={`axis-${a.item.id}`}
                  className={`radar-axis-group ${isActive ? 'active' : ''}`}
                  tabIndex={0}
                  role="button"
                  aria-label={`${a.item.name}: ${a.item.due > 0 ? `${a.item.pct}% (${a.item.complete} of ${a.item.due} due)` : 'no due occurrences'}`}
                  aria-pressed={selectedIdx === a.index}
                  onMouseEnter={() => setHoverIdx(a.index)}
                  onFocus={() => setHoverIdx(a.index)}
                  onBlur={() => setHoverIdx(null)}
                  onClick={() => handleToggleSelect(a.index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      handleToggleSelect(a.index);
                    } else if (e.key === 'Escape') {
                      setSelectedIdx(null);
                      setHoverIdx(null);
                    }
                  }}
                >
                  {/* Generous hit target at point & label */}
                  <circle cx={a.valX} cy={a.valY} r="16" fill="transparent" />
                  <circle cx={a.labelX} cy={a.labelY} r="22" fill="transparent" />

                  {/* Active point aura */}
                  {isActive && (
                    <circle
                      cx={a.valX}
                      cy={a.valY}
                      r="9.5"
                      className="radar-point-aura"
                    />
                  )}

                  {/* Vertex marker dot */}
                  <circle
                    cx={a.valX}
                    cy={a.valY}
                    r={isActive ? 6 : 4.8}
                    className={`radar-vertex-dot ${a.meetsTarget ? 'on-target' : ''} ${isActive ? 'active' : ''}`}
                  />

                  {/* Axis label + percentage */}
                  <text
                    x={a.labelX}
                    y={a.labelY}
                    textAnchor={a.textAnchor}
                    className="radar-axis-label"
                  >
                    <tspan x={a.labelX} dy="0" className="radar-label-name">
                      {a.shortName}
                    </tspan>
                    <tspan x={a.labelX} dy="14" className="radar-label-pct">
                      {pctText}
                    </tspan>
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      )}
    </div>
  );
};

export const HabitRadarChart = React.memo(HabitRadarChartComponent);

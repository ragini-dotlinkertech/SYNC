interface SparklineProps {
  points: number[];
  width?: number;
  height?: number;
}

/** A minimal decorative SVG sparkline — no charting library, just a polyline over a normalized range. */
export function Sparkline({ points, width = 240, height = 56 }: SparklineProps) {
  if (points.length < 2) return null;

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const step = width / (points.length - 1);

  const coords = points.map((value, index) => {
    const x = index * step;
    const y = height - ((value - min) / range) * (height - 8) - 4;
    return `${x},${y}`;
  });

  const lastPoint = coords[coords.length - 1]?.split(",").map(Number) ?? [0, 0];

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      width={width}
      height={height}
      className="text-primary"
      role="img"
      aria-label="Illustrative trend sparkline"
    >
      <polyline
        points={coords.join(" ")}
        fill="none"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx={lastPoint[0]} cy={lastPoint[1]} r={3} fill="currentColor" />
    </svg>
  );
}

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const axisProps = {
  stroke: "var(--color-muted-foreground)",
  fontSize: 12,
  fontWeight: 500,
  tickLine: false,
  axisLine: false,
  tickMargin: 10,
  minTickGap: 12,
} as const;

const gridProps = {
  stroke: "var(--color-border)",
  strokeOpacity: 0.55,
  strokeDasharray: "2 6",
  vertical: false,
} as const;

const tooltipStyle = {
  cursor: { stroke: "var(--color-border)", strokeWidth: 1 },
  contentStyle: {
    background: "var(--color-popover)",
    border: "1px solid var(--color-border)",
    borderRadius: "14px",
    fontSize: "13px",
    padding: "10px 12px",
    boxShadow: "var(--shadow-elevated)",
    color: "var(--color-popover-foreground)",
  },
  labelStyle: {
    fontWeight: 600,
    marginBottom: "4px",
    color: "var(--color-foreground)",
  },
  itemStyle: { padding: "1px 0" },
} as const;

const chartMargin = { left: 4, right: 10, top: 10, bottom: 0 } as const;

/** Compact axis numbers: 12000 -> 12k, keeps the gutter narrow and calm. */
const compact = (v: number) =>
  Math.abs(v) >= 1000 ? `${(v / 1000).toFixed(Math.abs(v) < 10000 ? 1 : 0)}k` : String(v);

interface SeriesProps {
  data: Record<string, string | number>[];
  xKey: string;
  yKeys: { key: string; color: string; label?: string }[];
}

export function TrendAreaChart({ data, xKey, yKeys }: SeriesProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={chartMargin}>
        <defs>
          {yKeys.map((y) => (
            <linearGradient key={y.key} id={`grad-${y.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={y.color} stopOpacity={0.24} />
              <stop offset="60%" stopColor={y.color} stopOpacity={0.06} />
              <stop offset="100%" stopColor={y.color} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        <CartesianGrid {...gridProps} />
        <XAxis dataKey={xKey} {...axisProps} />
        <YAxis {...axisProps} width={44} tickFormatter={compact} />
        <Tooltip {...tooltipStyle} />
        {yKeys.map((y, i) => (
          <Area
            key={y.key}
            type="natural"
            dataKey={y.key}
            stroke={y.color}
            strokeWidth={2.25}
            fill={`url(#grad-${y.key})`}
            activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--color-card)" }}
            animationDuration={900}
            animationBegin={i * 120}
            animationEasing="ease-out"
          />
        ))}
      </AreaChart>
    </ResponsiveContainer>
  );
}

export function TrendLineChart({ data, xKey, yKeys }: SeriesProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data} margin={chartMargin}>
        <CartesianGrid {...gridProps} />
        <XAxis dataKey={xKey} {...axisProps} />
        <YAxis {...axisProps} width={44} tickFormatter={compact} />
        <Tooltip {...tooltipStyle} />
        {yKeys.map((y, i) => (
          <Line
            key={y.key}
            type="natural"
            dataKey={y.key}
            stroke={y.color}
            strokeWidth={2.25}
            dot={false}
            activeDot={{ r: 4, strokeWidth: 2, stroke: "var(--color-card)" }}
            animationDuration={900}
            animationBegin={i * 120}
            animationEasing="ease-out"
          />
        ))}
      </LineChart>
    </ResponsiveContainer>
  );
}

export function CategoryBarChart({ data, xKey, yKeys }: SeriesProps) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data} margin={chartMargin}>
        <CartesianGrid {...gridProps} />
        <XAxis dataKey={xKey} {...axisProps} />
        <YAxis {...axisProps} width={44} tickFormatter={compact} />
        <Tooltip {...tooltipStyle} cursor={{ fill: "var(--color-muted)", opacity: 0.5 }} />
        {yKeys.map((y, i) => (
          <Bar
            key={y.key}
            dataKey={y.key}
            fill={y.color}
            radius={[8, 8, 0, 0]}
            maxBarSize={34}
            animationDuration={800}
            animationBegin={i * 120}
            animationEasing="ease-out"
          />
        ))}
      </BarChart>
    </ResponsiveContainer>
  );
}

export function DonutChart({
  data,
  colors = CHART_COLORS,
}: {
  data: { name: string; value: number }[];
  colors?: string[];
}) {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Tooltip {...tooltipStyle} cursor={false} />
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          innerRadius="62%"
          outerRadius="84%"
          paddingAngle={2.5}
          cornerRadius={6}
          animationDuration={900}
          animationEasing="ease-out"
        >
          {data.map((entry, i) => (
            <Cell key={entry.name} fill={colors[i % colors.length]} stroke="none" />
          ))}
        </Pie>
      </PieChart>
    </ResponsiveContainer>
  );
}

export const CHART_COLORS = [
  "var(--color-chart-1)",
  "var(--color-chart-2)",
  "var(--color-chart-3)",
  "var(--color-chart-4)",
  "var(--color-chart-5)",
];

import React from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
} from 'recharts';
import { SimpleCard as Card } from '@sync-platform/ui';
import { Badge } from '@sync-platform/ui';
import { Clock, TrendingUp, CheckCircle2, FileSpreadsheet } from 'lucide-react';

const turnaroundData = [
  { day: 'Mon', avgMins: 48, targetMins: 60, volume: 42 },
  { day: 'Tue', avgMins: 42, targetMins: 60, volume: 51 },
  { day: 'Wed', avgMins: 39, targetMins: 60, volume: 45 },
  { day: 'Thu', avgMins: 44, targetMins: 60, volume: 58 },
  { day: 'Fri', avgMins: 41, targetMins: 60, volume: 62 },
  { day: 'Sat', avgMins: 36, targetMins: 60, volume: 28 },
  { day: 'Sun', avgMins: 38, targetMins: 60, volume: 22 },
];

const categoryData = [
  { name: 'Hematology', count: 184 },
  { name: 'Biochemistry', count: 240 },
  { name: 'Endocrinology', count: 112 },
  { name: 'Parasitology', count: 95 },
  { name: 'Immunology', count: 68 },
];

export const ReportsPage: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-xl font-bold text-zinc-900 dark:text-zinc-100 tracking-tight">Turnaround Time & Operational Reports</h1>
          <p className="text-xs text-zinc-500">
            Performance analytics monitoring laboratory turnaround time SLAs, phlebotomy volumes, and test distributions.
          </p>
        </div>
        <Badge variant="success" icon={<Clock className="w-3.5 h-3.5" />}>
          Weekly Average: 41.2 mins (SLA: 60 mins)
        </Badge>
      </div>

      {/* Overview Stat Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <Card padding="sm">
          <span className="text-[11px] text-zinc-400 font-medium">Average Turnaround Time</span>
          <div className="text-2xl font-bold text-teal-700 dark:text-teal-400 mt-1">41.2 mins</div>
          <span className="text-[10px] text-teal-600">18.8 minutes faster than target SLA</span>
        </Card>
        <Card padding="sm">
          <span className="text-[11px] text-zinc-400 font-medium">Total Weekly Samples Processed</span>
          <div className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 mt-1">342 tests</div>
          <span className="text-[10px] text-zinc-500">Ridge & Cantonments hub total</span>
        </Card>
        <Card padding="sm">
          <span className="text-[11px] text-zinc-400 font-medium">IQC Quality Pass Rate</span>
          <div className="text-2xl font-bold text-emerald-600 mt-1">99.8%</div>
          <span className="text-[10px] text-emerald-600">Zero recalibration failures</span>
        </Card>
      </div>

      {/* Recharts Performance Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Line Chart: Daily Turnaround vs SLA */}
        <Card title="Daily Mean Turnaround Time (Minutes)" subtitle="Compared against 60-minute SLA threshold">
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={turnaroundData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="day" tick={{ fill: 'var(--chart-tick)', fontSize: 11 }} axisLine={{ stroke: 'var(--chart-grid)' }} tickLine={{ stroke: 'var(--chart-grid)' }} />
                <YAxis tick={{ fill: 'var(--chart-tick)', fontSize: 11 }} axisLine={{ stroke: 'var(--chart-grid)' }} tickLine={{ stroke: 'var(--chart-grid)' }} />
                <Tooltip
                  contentStyle={{ background: 'var(--chart-tooltip-bg)', border: '1px solid var(--chart-tooltip-border)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: 'var(--chart-tooltip-text)' }}
                  itemStyle={{ color: 'var(--chart-tooltip-text)' }}
                />
                <Line type="monotone" dataKey="avgMins" stroke="#0f766e" strokeWidth={2.5} name="Avg TAT (Mins)" />
                <Line type="monotone" dataKey="targetMins" stroke="#e11d48" strokeDasharray="4 4" name="SLA Ceiling (60m)" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </Card>

        {/* Bar Chart: Test Volume by Diagnostic Category */}
        <Card title="Weekly Volume by Diagnostic Department" subtitle="Distribution across laboratory sections">
          <div className="h-64 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" stroke="var(--chart-grid)" />
                <XAxis dataKey="name" tick={{ fill: 'var(--chart-tick)', fontSize: 11 }} axisLine={{ stroke: 'var(--chart-grid)' }} tickLine={{ stroke: 'var(--chart-grid)' }} />
                <YAxis tick={{ fill: 'var(--chart-tick)', fontSize: 11 }} axisLine={{ stroke: 'var(--chart-grid)' }} tickLine={{ stroke: 'var(--chart-grid)' }} />
                <Tooltip
                  cursor={{ fill: 'var(--chart-grid)', opacity: 0.3 }}
                  contentStyle={{ background: 'var(--chart-tooltip-bg)', border: '1px solid var(--chart-tooltip-border)', borderRadius: 8, fontSize: 12 }}
                  labelStyle={{ color: 'var(--chart-tooltip-text)' }}
                  itemStyle={{ color: 'var(--chart-tooltip-text)' }}
                />
                <Bar dataKey="count" fill="#14b8a6" radius={[6, 6, 0, 0]} name="Samples Processed" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </Card>
      </div>
    </div>
  );
};

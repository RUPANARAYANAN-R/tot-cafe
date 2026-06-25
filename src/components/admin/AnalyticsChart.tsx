'use client';

import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from 'recharts';

/* ── Custom dark-themed tooltip ──────────────────────────────────────── */
interface TooltipPayloadItem {
  name: string;
  value: number;
  color: string;
}

function DarkTooltip({
  active,
  payload,
  label,
}: {
  active?: boolean;
  payload?: TooltipPayloadItem[];
  label?: string;
}) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-white/10 bg-[#2A2A2A] px-3 py-2 shadow-xl">
      <p className="text-xs text-[#BDBDBD] mb-1">{label}</p>
      {payload.map((entry, i) => (
        <p key={i} className="text-sm font-semibold" style={{ color: entry.color }}>
          {entry.name}: {typeof entry.value === 'number' ? `₹${entry.value.toLocaleString()}` : entry.value}
        </p>
      ))}
    </div>
  );
}

/* ── Revenue Line Chart ──────────────────────────────────────────────── */
interface RevenueChartProps {
  data: { date: string; revenue: number }[];
}

export function RevenueLineChart({ data }: RevenueChartProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-[#1E1E1E] p-6">
      <h3 className="text-base font-semibold text-white mb-5">Revenue Trend</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="date"
              tick={{ fill: '#BDBDBD', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#BDBDBD', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v: number) => `₹${(v / 1000).toFixed(0)}k`}
            />
            <Tooltip content={<DarkTooltip />} />
            <Line
              type="monotone"
              dataKey="revenue"
              name="Revenue"
              stroke="#D4A373"
              strokeWidth={2.5}
              dot={{ fill: '#D4A373', r: 4, strokeWidth: 0 }}
              activeDot={{ fill: '#D4A373', r: 6, strokeWidth: 2, stroke: '#1E1E1E' }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ── Top Selling Items Bar Chart ─────────────────────────────────────── */
interface TopItemsChartProps {
  data: { name: string; count: number; revenue: number }[];
}

export function TopItemsBarChart({ data }: TopItemsChartProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-[#1E1E1E] p-6">
      <h3 className="text-base font-semibold text-white mb-5">Top Selling Items</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} layout="vertical" barCategoryGap="20%">
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
            <XAxis
              type="number"
              tick={{ fill: '#BDBDBD', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              type="category"
              dataKey="name"
              tick={{ fill: '#BDBDBD', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
              width={120}
            />
            <Tooltip content={<DarkTooltip />} />
            <Bar
              dataKey="count"
              name="Orders"
              fill="#E63946"
              radius={[0, 6, 6, 0]}
              barSize={18}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

/* ── Peak Hours Area Chart ───────────────────────────────────────────── */
interface PeakHoursChartProps {
  data: { hour: string; orders: number }[];
}

export function PeakHoursAreaChart({ data }: PeakHoursChartProps) {
  return (
    <div className="rounded-2xl border border-white/5 bg-[#1E1E1E] p-6">
      <h3 className="text-base font-semibold text-white mb-5">Peak Hours</h3>
      <div className="h-72">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="peakGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#D4A373" stopOpacity={0.3} />
                <stop offset="100%" stopColor="#D4A373" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
            <XAxis
              dataKey="hour"
              tick={{ fill: '#BDBDBD', fontSize: 11 }}
              axisLine={{ stroke: 'rgba(255,255,255,0.1)' }}
              tickLine={false}
            />
            <YAxis
              tick={{ fill: '#BDBDBD', fontSize: 11 }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<DarkTooltip />} />
            <Area
              type="monotone"
              dataKey="orders"
              name="Orders"
              stroke="#D4A373"
              strokeWidth={2}
              fill="url(#peakGradient)"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  AreaChart,
  Area,
  BarChart,
  Bar,
} from "recharts";
import { formatFee } from "@/lib/format";

const tooltipStyle = {
  background: "rgba(10,18,12,0.95)",
  border: "1px solid rgba(74,222,128,0.25)",
  borderRadius: 12,
  color: "#e8f5ec",
};

export function MarketValueChart({
  data,
}: {
  data: { date: string; value: number }[];
}) {
  const chartData = data.map((d) => ({
    ...d,
    label: d.date.slice(0, 4),
  }));

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={chartData}>
          <defs>
            <linearGradient id="mv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ade80" stopOpacity={0.45} />
              <stop offset="100%" stopColor="#4ade80" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke="rgba(74,222,128,0.08)" vertical={false} />
          <XAxis dataKey="label" stroke="#6d8576" fontSize={12} tickLine={false} />
          <YAxis
            stroke="#6d8576"
            fontSize={12}
            tickLine={false}
            tickFormatter={(v) => formatFee(v)}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value) => [formatFee(Number(value)), "Market value"]}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#4ade80"
            fill="url(#mv)"
            strokeWidth={2.5}
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}

export function TransferFeeChart({
  data,
}: {
  data: { name: string; fee: number }[];
}) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data} margin={{ left: 8, right: 8 }}>
          <CartesianGrid stroke="rgba(74,222,128,0.08)" vertical={false} />
          <XAxis dataKey="name" stroke="#6d8576" fontSize={11} tickLine={false} />
          <YAxis
            stroke="#6d8576"
            fontSize={12}
            tickLine={false}
            tickFormatter={(v) => formatFee(v)}
          />
          <Tooltip
            contentStyle={tooltipStyle}
            formatter={(value) => [formatFee(Number(value)), "Fee"]}
          />
          <Bar dataKey="fee" fill="#4ade80" radius={[10, 10, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

export function NetSpendChart({
  data,
}: {
  data: { label: string; spend: number; income: number }[];
}) {
  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data}>
          <CartesianGrid stroke="rgba(74,222,128,0.08)" vertical={false} />
          <XAxis dataKey="label" stroke="#6d8576" fontSize={12} tickLine={false} />
          <YAxis
            stroke="#6d8576"
            fontSize={12}
            tickLine={false}
            tickFormatter={(v) => formatFee(v)}
          />
          <Tooltip contentStyle={tooltipStyle} />
          <Line type="monotone" dataKey="spend" stroke="#f87171" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="income" stroke="#4ade80" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

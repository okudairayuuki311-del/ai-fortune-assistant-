"use client";

import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
} from "recharts";

export interface YearlyLuckPoint {
  month: string;
  score: number;
  message?: string;
}

export function LuckLineChart({
  data,
  dark = true,
}: {
  data: YearlyLuckPoint[];
  dark?: boolean;
}) {
  const gridColor = dark ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.08)";
  const axisColor = dark ? "#8d99cd" : "#6b7280";

  return (
    <div className="h-64 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 10, right: 16, left: -16, bottom: 0 }}>
          <CartesianGrid stroke={gridColor} vertical={false} />
          <XAxis dataKey="month" stroke={axisColor} fontSize={12} tickLine={false} />
          <YAxis domain={[0, 100]} stroke={axisColor} fontSize={12} tickLine={false} />
          <Tooltip
            contentStyle={{
              background: dark ? "#171c3d" : "#ffffff",
              border: "1px solid rgba(228,179,44,0.4)",
              borderRadius: 8,
              color: dark ? "#f0f2fa" : "#111827",
            }}
            labelStyle={{ color: "#e4b32c" }}
          />
          <Line
            type="monotone"
            dataKey="score"
            stroke="#e4b32c"
            strokeWidth={2}
            dot={{ r: 3, fill: "#e4b32c" }}
            activeDot={{ r: 5 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

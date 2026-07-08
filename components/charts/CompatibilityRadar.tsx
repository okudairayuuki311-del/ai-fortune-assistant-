"use client";

import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

export interface CompatibilityScores {
  values: number;
  love: number;
  marriage: number;
  communication: number;
  moneySense: number;
  future: number;
}

interface Labels {
  values: string;
  love: string;
  marriage: string;
  communication: string;
  moneySense: string;
  future: string;
}

export function CompatibilityRadar({
  scores,
  labels,
  dark = true,
}: {
  scores: CompatibilityScores;
  labels: Labels;
  dark?: boolean;
}) {
  const data = [
    { key: labels.values, value: scores.values },
    { key: labels.love, value: scores.love },
    { key: labels.marriage, value: scores.marriage },
    { key: labels.communication, value: scores.communication },
    { key: labels.moneySense, value: scores.moneySense },
    { key: labels.future, value: scores.future },
  ];

  const gridColor = dark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)";
  const axisColor = dark ? "#8d99cd" : "#6b7280";
  const radiusColor = dark ? "rgba(255,255,255,0.15)" : "rgba(0,0,0,0.12)";

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} outerRadius="75%">
          <PolarGrid stroke={gridColor} />
          <PolarAngleAxis dataKey="key" stroke={axisColor} fontSize={12} />
          <PolarRadiusAxis domain={[0, 100]} stroke={radiusColor} tick={false} />
          <Radar dataKey="value" stroke="#e4b32c" fill="#e4b32c" fillOpacity={0.35} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
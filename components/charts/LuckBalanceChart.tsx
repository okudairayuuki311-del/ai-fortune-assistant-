"use client";

import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

export interface LuckBalanceScores {
  love: number;
  work: number;
  money: number;
  relationship: number;
  health: number;
}

interface Labels {
  love: string;
  work: string;
  money: string;
  relationship: string;
  health: string;
}

export function LuckBalanceChart({
  scores,
  labels,
  dark = true,
}: {
  scores: LuckBalanceScores;
  labels: Labels;
  dark?: boolean;
}) {
  const data = [
    { key: labels.love, value: scores.love },
    { key: labels.work, value: scores.work },
    { key: labels.money, value: scores.money },
    { key: labels.relationship, value: scores.relationship },
    { key: labels.health, value: scores.health },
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
          <Radar dataKey="value" stroke="#c084fc" fill="#c084fc" fillOpacity={0.35} />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}
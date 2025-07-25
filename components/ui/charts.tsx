"use client";

import React from "react";
import {
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  Area,
  AreaChart,
  RadialBarChart,
  RadialBar,
  Legend
} from "recharts";

// Color palettes
const COLORS = {
  primary: "#3b82f6",
  secondary: "#8b5cf6", 
  success: "#10b981",
  warning: "#f59e0b",
  danger: "#ef4444",
  easy: "#22c55e",
  medium: "#f59e0b", 
  hard: "#ef4444"
};

const DIFFICULTY_COLORS = ["#22c55e", "#f59e0b", "#ef4444"];

// Custom Tooltip Component
interface TooltipProps {
  active?: boolean;
  payload?: Array<{
    name: string;
    value: number;
    color: string;
    payload?: unknown;
  }>;
  label?: string;
}

const CustomTooltip = ({ active, payload, label }: TooltipProps) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-background border rounded-lg shadow-lg p-3">
        {label && <p className="font-medium text-foreground">{label}</p>}
        {payload.map((entry, index: number) => (
          <p key={index} className="text-sm" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

// Difficulty Distribution Pie Chart
export function DifficultyDistributionChart({ data }: { data: Array<{ name: string; value: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          labelLine={false}
          label={({ name, percent }) => `${name}: ${((percent || 0) * 100).toFixed(0)}%`}
          outerRadius={80}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={DIFFICULTY_COLORS[index % DIFFICULTY_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
      </PieChart>
    </ResponsiveContainer>
  );
}

// Progress Over Time Line Chart
export function ProgressOverTimeChart({ data }: { data: Array<{ date: string; solved: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={data}>
        <defs>
          <linearGradient id="colorSolved" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.8}/>
            <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0.1}/>
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis 
          dataKey="date" 
          className="text-xs fill-muted-foreground"
        />
        <YAxis className="text-xs fill-muted-foreground" />
        <Tooltip content={<CustomTooltip />} />
        <Area
          type="monotone"
          dataKey="solved"
          stroke={COLORS.primary}
          fillOpacity={1}
          fill="url(#colorSolved)"
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// Submission Activity Heatmap-style Chart
export function SubmissionActivityChart({ data }: { data: Array<{ day: string; submissions: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={250}>
      <BarChart data={data} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis 
          dataKey="day" 
          className="text-xs fill-muted-foreground"
        />
        <YAxis className="text-xs fill-muted-foreground" />
        <Tooltip content={<CustomTooltip />} />
        <Bar dataKey="submissions" fill={COLORS.secondary} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// Language Usage Chart
export function LanguageUsageChart({ data }: { data: Array<{ name: string; value: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          innerRadius={60}
          outerRadius={100}
          fill="#8884d8"
          dataKey="value"
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={Object.values(COLORS)[index % Object.values(COLORS).length]} />
          ))}
        </Pie>
        <Tooltip content={<CustomTooltip />} />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
}

// Performance Metrics Radar Chart (using Radial Bar as alternative)
export function PerformanceMetricsChart({ data }: { data: Array<{ subject: string; score: number; fullMark: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <RadialBarChart cx="50%" cy="50%" innerRadius="10%" outerRadius="80%" data={data}>
        <RadialBar
          dataKey="score"
          fill={COLORS.primary}
        />
        <Legend iconSize={10} layout="vertical" verticalAlign="middle" align="right" />
        <Tooltip content={<CustomTooltip />} />
      </RadialBarChart>
    </ResponsiveContainer>
  );
}

// Topics Mastery Chart
export function TopicsMasteryChart({ data }: { data: Array<{ topic: string; solved: number; total: number }> }) {
  const chartData = data.map(item => ({
    ...item,
    percentage: (item.solved / item.total) * 100
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData} layout="horizontal" margin={{ top: 20, right: 30, left: 60, bottom: 5 }}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis type="number" domain={[0, 100]} className="text-xs fill-muted-foreground" />
        <YAxis dataKey="topic" type="category" className="text-xs fill-muted-foreground" />
        <Tooltip 
          content={({ active, payload, label }) => {
            if (active && payload && payload.length) {
              const data = payload[0].payload;
              return (
                <div className="bg-background border rounded-lg shadow-lg p-3">
                  <p className="font-medium text-foreground">{label}</p>
                  <p className="text-sm text-muted-foreground">
                    {data.solved} / {data.total} solved ({data.percentage.toFixed(1)}%)
                  </p>
                </div>
              );
            }
            return null;
          }}
        />
        <Bar dataKey="percentage" fill={COLORS.success} radius={[0, 4, 4, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

// Streak Calendar Visualization
export function StreakCalendarChart({ data }: { data: Array<{ date: string; count: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={200}>
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis 
          dataKey="date" 
          className="text-xs fill-muted-foreground"
          interval="preserveStartEnd"
        />
        <YAxis className="text-xs fill-muted-foreground" />
        <Tooltip content={<CustomTooltip />} />
        <Bar 
          dataKey="count" 
          fill={COLORS.warning}
          radius={[2, 2, 0, 0]}
        />
      </BarChart>
    </ResponsiveContainer>
  );
}

// Weekly Activity Chart
export function WeeklyActivityChart({ data }: { data: Array<{ week: string; problems: number; time: number }> }) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
        <XAxis dataKey="week" className="text-xs fill-muted-foreground" />
        <YAxis yAxisId="left" className="text-xs fill-muted-foreground" />
        <YAxis yAxisId="right" orientation="right" className="text-xs fill-muted-foreground" />
        <Tooltip content={<CustomTooltip />} />
        <Line 
          yAxisId="left"
          type="monotone" 
          dataKey="problems" 
          stroke={COLORS.primary} 
          strokeWidth={3}
          dot={{ fill: COLORS.primary, strokeWidth: 2, r: 4 }}
        />
        <Line 
          yAxisId="right"
          type="monotone" 
          dataKey="time" 
          stroke={COLORS.secondary} 
          strokeWidth={3}
          dot={{ fill: COLORS.secondary, strokeWidth: 2, r: 4 }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}

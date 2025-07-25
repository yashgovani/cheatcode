"use client";

import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface AnimatedStatsProps {
  title: string;
  value: number;
  maxValue?: number;
  suffix?: string;
  color?: string;
  icon?: React.ReactNode;
}

export function AnimatedStatsCard({ 
  title, 
  value, 
  maxValue = 100, 
  suffix = "", 
  color = "bg-gradient-to-r from-blue-500 to-purple-600",
  icon 
}: AnimatedStatsProps) {
  const percentage = maxValue > 0 ? (value / maxValue) * 100 : 0;
  
  return (
    <Card className="relative overflow-hidden group hover:shadow-lg transition-all duration-300">
      <div className={`absolute inset-0 opacity-5 ${color}`} />
      <CardContent className="relative p-6">
        <div className="flex items-center justify-between">
          <div className="space-y-2">
            <p className="text-sm font-medium text-muted-foreground">{title}</p>
            <div className="flex items-baseline space-x-1">
              <span className="text-3xl font-bold tracking-tight">
                {value.toLocaleString()}
              </span>
              {suffix && <span className="text-sm text-muted-foreground">{suffix}</span>}
            </div>
            {maxValue > 0 && (
              <div className="space-y-1">
                <Progress value={percentage} className="h-2" />
                <p className="text-xs text-muted-foreground">
                  {percentage.toFixed(1)}% of {maxValue.toLocaleString()}
                </p>
              </div>
            )}
          </div>
          {icon && (
            <div className="flex-shrink-0 p-3 rounded-full bg-primary/10 text-primary group-hover:scale-110 transition-transform duration-300">
              {icon}
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}

interface CircularProgressProps {
  value: number;
  maxValue: number;
  size?: number;
  strokeWidth?: number;
  color?: string;
  label?: string;
}

export function CircularProgress({ 
  value, 
  maxValue, 
  size = 120, 
  strokeWidth = 8, 
  color = "#3b82f6",
  label 
}: CircularProgressProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percentage = (value / maxValue) * 100;
  const strokeDashoffset = circumference - (percentage / 100) * circumference;
  
  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="transform -rotate-90">
        {/* Background circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="currentColor"
          strokeWidth={strokeWidth}
          className="text-muted opacity-20"
        />
        {/* Progress circle */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className="transition-all duration-1000 ease-out"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <span className="text-2xl font-bold">{value}</span>
        {label && <span className="text-xs text-muted-foreground text-center">{label}</span>}
      </div>
    </div>
  );
}

interface GradientBarProps {
  data: Array<{ name: string; value: number; color?: string }>;
  height?: number;
}

export function GradientBar({ data, height = 40 }: GradientBarProps) {
  const total = data.reduce((sum, item) => sum + item.value, 0);
  
  return (
    <div className="space-y-4">
      <div 
        className="flex rounded-lg overflow-hidden shadow-sm"
        style={{ height: `${height}px` }}
      >
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const colors = [
            "bg-gradient-to-r from-green-400 to-green-600",
            "bg-gradient-to-r from-yellow-400 to-yellow-600", 
            "bg-gradient-to-r from-red-400 to-red-600",
            "bg-gradient-to-r from-blue-400 to-blue-600",
            "bg-gradient-to-r from-purple-400 to-purple-600"
          ];
          
          return (
            <div
              key={item.name}
              className={`${item.color || colors[index % colors.length]} transition-all duration-500 hover:scale-105 hover:shadow-lg flex items-center justify-center`}
              style={{ width: `${percentage}%` }}
              title={`${item.name}: ${item.value} (${percentage.toFixed(1)}%)`}
            >
              {percentage > 15 && (
                <span className="text-white text-sm font-medium">
                  {item.value}
                </span>
              )}
            </div>
          );
        })}
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-2">
        {data.map((item, index) => {
          const percentage = (item.value / total) * 100;
          const colors = [
            "text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300",
            "text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300",
            "text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300",
            "text-blue-600 bg-blue-100 dark:bg-blue-900 dark:text-blue-300",
            "text-purple-600 bg-purple-100 dark:bg-purple-900 dark:text-purple-300"
          ];
          
          return (
            <div key={item.name} className="text-center space-y-1">
              <div className={`inline-flex items-center rounded-full px-2 py-1 text-xs font-medium ${colors[index % colors.length]}`}>
                {item.name}
              </div>
              <div className="text-sm font-medium">{item.value}</div>
              <div className="text-xs text-muted-foreground">{percentage.toFixed(1)}%</div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

interface HeatmapProps {
  data: Array<{ date: string; count: number }>;
  maxCount?: number;
}

export function ActivityHeatmap({ data, maxCount }: HeatmapProps) {
  const max = maxCount || Math.max(...data.map(d => d.count));
  
  const getIntensity = (count: number) => {
    if (count === 0) return "bg-muted";
    const intensity = (count / max) * 4;
    if (intensity <= 1) return "bg-green-200 dark:bg-green-900";
    if (intensity <= 2) return "bg-green-300 dark:bg-green-800";
    if (intensity <= 3) return "bg-green-400 dark:bg-green-700";
    return "bg-green-500 dark:bg-green-600";
  };
  
  return (
    <div className="space-y-3">
      <div className="grid grid-cols-7 gap-1">
        {data.map((day, index) => (
          <div
            key={index}
            className={`aspect-square rounded-sm ${getIntensity(day.count)} transition-all duration-200 hover:scale-110 hover:shadow-md cursor-pointer`}
            title={`${day.date}: ${day.count} submissions`}
          />
        ))}
      </div>
      
      <div className="flex items-center justify-between text-xs text-muted-foreground">
        <span>Less</span>
        <div className="flex items-center space-x-1">
          <div className="w-3 h-3 bg-muted rounded-sm" />
          <div className="w-3 h-3 bg-green-200 dark:bg-green-900 rounded-sm" />
          <div className="w-3 h-3 bg-green-300 dark:bg-green-800 rounded-sm" />
          <div className="w-3 h-3 bg-green-400 dark:bg-green-700 rounded-sm" />
          <div className="w-3 h-3 bg-green-500 dark:bg-green-600 rounded-sm" />
        </div>
        <span>More</span>
      </div>
    </div>
  );
}

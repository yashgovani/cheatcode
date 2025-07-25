"use client";

import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  DifficultyDistributionChart,
  ProgressOverTimeChart,
  SubmissionActivityChart,
  LanguageUsageChart,
  TopicsMasteryChart,
  WeeklyActivityChart
} from "@/components/ui/charts";
import {
  AnimatedStatsCard,
  CircularProgress,
  GradientBar,
  ActivityHeatmap
} from "@/components/ui/dashboard-stats";
import { 
  CheckCircle, 
  Clock, 
  Trophy, 
  Target, 
  TrendingUp, 
  Calendar,
  Star,
  Award,
  ArrowLeft,
  BarChart3,
  PieChart,
  Activity,
  Zap
} from "lucide-react";

interface UserStats {
  totalSolved: number;
  totalProblems: number;
  easyLoved: number;
  mediumSolved: number;
  hardSolved: number;
  rank: number;
  points: number;
  streak: number;
  submissions: number;
  acceptanceRate: number;
}

interface SolvedProblem {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  solvedDate: string;
  timeSpent: string;
  language: string;
}

const userStats: UserStats = {
  totalSolved: 157,
  totalProblems: 2847,
  easyLoved: 89,
  mediumSolved: 52,
  hardSolved: 16,
  rank: 12543,
  points: 1250,
  streak: 7,
  submissions: 234,
  acceptanceRate: 67.1
};

const recentSolved: SolvedProblem[] = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    solvedDate: "2025-01-23",
    timeSpent: "12m 30s",
    language: "JavaScript"
  },
  {
    id: 15,
    title: "3Sum",
    difficulty: "Medium", 
    solvedDate: "2025-01-22",
    timeSpent: "28m 45s",
    language: "Python"
  },
  {
    id: 42,
    title: "Trapping Rain Water",
    difficulty: "Hard",
    solvedDate: "2025-01-21",
    timeSpent: "45m 12s",
    language: "JavaScript"
  },
  {
    id: 121,
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    solvedDate: "2025-01-20",
    timeSpent: "8m 15s",
    language: "Java"
  },
  {
    id: 200,
    title: "Number of Islands",
    difficulty: "Medium",
    solvedDate: "2025-01-19",
    timeSpent: "22m 33s",
    language: "C++"
  }
];

// Chart Data
const difficultyData = [
  { name: "Easy", value: userStats.easyLoved },
  { name: "Medium", value: userStats.mediumSolved },
  { name: "Hard", value: userStats.hardSolved }
];

const progressData = [
  { date: "Jan 1", solved: 120 },
  { date: "Jan 8", solved: 125 },
  { date: "Jan 15", solved: 135 },
  { date: "Jan 22", solved: 145 },
  { date: "Jan 29", solved: 157 }
];

const activityData = [
  { day: "Mon", submissions: 12 },
  { day: "Tue", submissions: 8 },
  { day: "Wed", submissions: 15 },
  { day: "Thu", submissions: 10 },
  { day: "Fri", submissions: 18 },
  { day: "Sat", submissions: 25 },
  { day: "Sun", submissions: 14 }
];

const languageData = [
  { name: "JavaScript", value: 45 },
  { name: "Python", value: 35 },
  { name: "Java", value: 25 },
  { name: "C++", value: 20 },
  { name: "TypeScript", value: 15 }
];

const topicsData = [
  { topic: "Arrays", solved: 45, total: 50 },
  { topic: "Strings", solved: 32, total: 40 },
  { topic: "Trees", solved: 18, total: 25 },
  { topic: "Graphs", solved: 12, total: 20 },
  { topic: "DP", solved: 8, total: 15 }
];

const weeklyData = [
  { week: "Week 1", problems: 8, time: 180 },
  { week: "Week 2", problems: 12, time: 220 },
  { week: "Week 3", problems: 15, time: 280 },
  { week: "Week 4", problems: 18, time: 310 }
];

// Generate heatmap data for the last 7 weeks
const heatmapData = Array.from({ length: 49 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (48 - i));
  return {
    date: date.toISOString().split('T')[0],
    count: Math.floor(Math.random() * 6) // Random 0-5 submissions per day
  };
});

// Animated stats data
const difficultyStatsData = [
  { name: "Easy", value: userStats.easyLoved },
  { name: "Medium", value: userStats.mediumSolved },
  { name: "Hard", value: userStats.hardSolved }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy": return "text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300";
    case "Medium": return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300";
    case "Hard": return "text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300";
    default: return "text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-300";
  }
};

interface UserDashboardProps {
  onBack?: () => void;
}

export default function UserDashboard({ onBack }: UserDashboardProps) {
  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <div className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/20">
        <div className="flex items-center justify-between px-6 py-3">
          <div className="flex items-center space-x-4">
            {onBack && (
              <Button variant="ghost" size="sm" onClick={onBack}>
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back
              </Button>
            )}
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">CC</span>
              </div>
              <span className="text-xl font-bold text-foreground">User Dashboard</span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto p-6">
        <div className="max-w-7xl mx-auto space-y-6">
          {/* Enhanced User Info Section */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Animated Stats Cards */}
            <AnimatedStatsCard
              title="Problems Solved"
              value={userStats.totalSolved}
              maxValue={userStats.totalProblems}
              color="bg-gradient-to-r from-green-500 to-emerald-600"
              icon={<CheckCircle className="w-6 h-6" />}
            />
            
            <AnimatedStatsCard
              title="Current Streak"
              value={userStats.streak}
              suffix="days"
              color="bg-gradient-to-r from-orange-500 to-red-600"
              icon={<Zap className="w-6 h-6" />}
            />
            
            <AnimatedStatsCard
              title="Acceptance Rate"
              value={userStats.acceptanceRate}
              suffix="%"
              color="bg-gradient-to-r from-blue-500 to-purple-600"
              icon={<Target className="w-6 h-6" />}
            />
            
            <AnimatedStatsCard
              title="Total Points"
              value={userStats.points}
              color="bg-gradient-to-r from-yellow-500 to-orange-600"
              icon={<Trophy className="w-6 h-6" />}
            />
          </div>

          {/* Circular Progress and Difficulty Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Overall Progress */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="w-5 h-5" />
                  <span>Overall Progress</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="flex items-center justify-center">
                <CircularProgress 
                  value={userStats.totalSolved}
                  maxValue={200}
                  size={150}
                  strokeWidth={12}
                  color="#3b82f6"
                  label="problems solved"
                />
              </CardContent>
            </Card>

            {/* Difficulty Breakdown */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Difficulty Breakdown</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <GradientBar data={difficultyStatsData} height={50} />
              </CardContent>
            </Card>

            {/* Activity Heatmap */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Activity Heatmap</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ActivityHeatmap data={heatmapData} />
              </CardContent>
            </Card>
          </div>

          {/* Charts Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Difficulty Distribution */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <PieChart className="w-5 h-5" />
                  <span>Problem Difficulty Distribution</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <DifficultyDistributionChart data={difficultyData} />
              </CardContent>
            </Card>

            {/* Progress Over Time */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="w-5 h-5" />
                  <span>Progress Over Time</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ProgressOverTimeChart data={progressData} />
              </CardContent>
            </Card>

            {/* Weekly Activity */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Activity className="w-5 h-5" />
                  <span>Submission Activity</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <SubmissionActivityChart data={activityData} />
              </CardContent>
            </Card>

            {/* Language Usage */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Programming Languages</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <LanguageUsageChart data={languageData} />
              </CardContent>
            </Card>
          </div>

          {/* Topics Mastery and Weekly Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Topics Mastery */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Target className="w-5 h-5" />
                  <span>Topics Mastery</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <TopicsMasteryChart data={topicsData} />
              </CardContent>
            </Card>

            {/* Weekly Performance */}
            <Card className="hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calendar className="w-5 h-5" />
                  <span>Weekly Performance</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <WeeklyActivityChart data={weeklyData} />
              </CardContent>
            </Card>
          </div>

          {/* Recent Activity */}
          <Card className="hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Recent Submissions</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentSolved.map((problem) => (
                  <div key={problem.id} className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors">
                    <div className="flex items-center space-x-4">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <span className="font-medium">{problem.id}. {problem.title}</span>
                      </div>
                      <Badge className={getDifficultyColor(problem.difficulty)}>
                        {problem.difficulty}
                      </Badge>
                      <Badge variant="outline">{problem.language}</Badge>
                    </div>
                    
                    <div className="flex items-center space-x-4 text-sm text-muted-foreground">
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{problem.timeSpent}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Calendar className="w-4 h-4" />
                        <span>{new Date(problem.solvedDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 text-center">
                <Button variant="outline">View All Submissions</Button>
              </div>
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="hover:shadow-lg transition-all duration-300">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="w-5 h-5" />
                <span>Recent Achievements</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                  <div className="w-10 h-10 bg-yellow-100 dark:bg-yellow-900 rounded-full flex items-center justify-center">
                    <Trophy className="w-5 h-5 text-yellow-600" />
                  </div>
                  <div>
                    <div className="font-medium">100 Problems Solved</div>
                    <div className="text-xs text-muted-foreground">Earned 2 days ago</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                  <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                    <Star className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <div className="font-medium">7 Day Streak</div>
                    <div className="text-xs text-muted-foreground">Keep it up!</div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-muted/30 transition-colors">
                  <div className="w-10 h-10 bg-green-100 dark:bg-green-900 rounded-full flex items-center justify-center">
                    <Target className="w-5 h-5 text-green-600" />
                  </div>
                  <div>
                    <div className="font-medium">Array Master</div>
                    <div className="text-xs text-muted-foreground">Solved 50 array problems</div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}

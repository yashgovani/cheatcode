"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, Trophy, User, CheckCircle, XCircle } from "lucide-react";
import { ThemeToggle } from "@/components/ui/theme-toggle";

interface HeaderProps {
  username?: string;
  timeRemaining?: string;
  points?: number;
  onNavigate?: (page: "practice" | "problems" | "dashboard") => void;
  onUserProfileClick?: () => void;
}

export function Header({ 
  username = "Developer", 
  timeRemaining = "45:30", 
  points = 1250,
  onNavigate,
  onUserProfileClick 
}: HeaderProps) {
  return (
    <header className="border-b bg-card/50 backdrop-blur supports-[backdrop-filter]:bg-card/20">
      <div className="flex items-center justify-between px-6 py-3">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
              <span className="text-primary-foreground font-bold text-sm">CC</span>
            </div>
            <span className="text-xl font-bold text-foreground">CheatCode</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{timeRemaining}</span>
          </div>
          <div className="flex items-center space-x-2 text-sm text-muted-foreground">
            <Trophy className="w-4 h-4" />
            <span>{points} pts</span>
          </div>
          <ThemeToggle />
          <Button variant="outline" size="sm" onClick={() => onNavigate?.("problems")}>
            Problems
          </Button>
          <Button variant="outline" size="sm" onClick={onUserProfileClick}>
            <User className="w-4 h-4 mr-2" />
            {username}
          </Button>
        </div>
      </div>
    </header>
  );
}

interface TestResultProps {
  testCases: Array<{
    input: string;
    expected: string;
    actual?: string;
    passed?: boolean;
  }>;
  allPassed?: boolean;
}

export function TestResults({ testCases, allPassed = false }: TestResultProps) {
  return (
    <div className="space-y-2">
      {testCases.map((testCase, index) => (
        <div key={index} className="border rounded-lg p-3 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium">Test Case {index + 1}</span>
            {testCase.passed !== undefined && (
              <div className="flex items-center space-x-1">
                {testCase.passed ? (
                  <CheckCircle className="w-4 h-4 text-green-600" />
                ) : (
                  <XCircle className="w-4 h-4 text-red-600" />
                )}
                <span className={`text-xs ${testCase.passed ? 'text-green-600' : 'text-red-600'}`}>
                  {testCase.passed ? 'Passed' : 'Failed'}
                </span>
              </div>
            )}
          </div>
          
          <div className="text-xs space-y-1">
            <div><span className="font-medium">Input:</span> {testCase.input}</div>
            <div><span className="font-medium">Expected:</span> {testCase.expected}</div>
            {testCase.actual && (
              <div><span className="font-medium">Actual:</span> {testCase.actual}</div>
            )}
          </div>
        </div>
      ))}
      
      {allPassed && (
        <div className="flex items-center space-x-2 p-3 bg-green-50 dark:bg-green-950 border border-green-200 dark:border-green-800 rounded-lg">
          <CheckCircle className="w-5 h-5 text-green-600" />
          <span className="text-sm font-medium text-green-700 dark:text-green-300">
            All test cases passed! 🎉
          </span>
        </div>
      )}
    </div>
  );
}

interface ProblemStatsProps {
  difficulty: "Easy" | "Medium" | "Hard";
  acceptance: number;
  submissions: number;
  likes: number;
  dislikes: number;
}

export function ProblemStats({ difficulty, acceptance, submissions, likes, dislikes }: ProblemStatsProps) {
  const getDifficultyColor = (diff: string) => {
    switch (diff) {
      case "Easy": return "bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-300";
      case "Medium": return "bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-300";
      case "Hard": return "bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-300";
      default: return "bg-gray-100 text-gray-800 dark:bg-gray-900 dark:text-gray-300";
    }
  };

  // Format numbers consistently to avoid hydration issues
  const formatNumber = (num: number) => {
    // Use a simple manual formatting to avoid locale differences
    if (num >= 1000000) {
      return `${(num / 1000000).toFixed(1)}M`;
    } else if (num >= 1000) {
      return `${(num / 1000).toFixed(0)}K`;
    }
    return num.toString();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-lg">Statistics</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Difficulty</span>
          <Badge className={getDifficultyColor(difficulty)}>
            {difficulty}
          </Badge>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Acceptance Rate</span>
          <span className="text-sm font-medium">{acceptance}%</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Submissions</span>
          <span className="text-sm font-medium">{formatNumber(submissions)}</span>
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-sm text-muted-foreground">Likes</span>
          <div className="flex items-center space-x-2">
            <span className="text-sm font-medium text-green-600">{likes}</span>
            <span className="text-sm text-muted-foreground">/</span>
            <span className="text-sm font-medium text-red-600">{dislikes}</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

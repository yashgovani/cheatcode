"use client";

import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { 
  CheckCircle, 
  Circle, 
  Lock, 
  Search, 
  Filter, 
  ArrowLeft,
  ChevronDown,
  Star,
  Clock
} from "lucide-react";

interface Problem {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  status: "solved" | "attempted" | "locked" | "not-started";
  acceptance: number;
  tags: string[];
  likes: number;
  submissions: number;
  description: string;
}

const allProblems: Problem[] = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    status: "solved",
    acceptance: 54.2,
    tags: ["Array", "Hash Table"],
    likes: 8542,
    submissions: 12500000,
    description: "Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target."
  },
  {
    id: 2,
    title: "Add Two Numbers",
    difficulty: "Medium", 
    status: "attempted",
    acceptance: 41.8,
    tags: ["Linked List", "Math", "Recursion"],
    likes: 6234,
    submissions: 8750000,
    description: "You are given two non-empty linked lists representing two non-negative integers."
  },
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    status: "not-started",
    acceptance: 35.7,
    tags: ["Hash Table", "String", "Sliding Window"],
    likes: 7892,
    submissions: 9200000,
    description: "Given a string s, find the length of the longest substring without repeating characters."
  },
  {
    id: 4,
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    status: "locked",
    acceptance: 37.9,
    tags: ["Array", "Binary Search", "Divide and Conquer"],
    likes: 5431,
    submissions: 4200000,
    description: "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays."
  },
  {
    id: 5,
    title: "Longest Palindromic Substring",
    difficulty: "Medium",
    status: "not-started", 
    acceptance: 33.4,
    tags: ["String", "Dynamic Programming"],
    likes: 6789,
    submissions: 7800000,
    description: "Given a string s, return the longest palindromic substring in s."
  },
  {
    id: 6,
    title: "Zigzag Conversion",
    difficulty: "Medium",
    status: "not-started",
    acceptance: 45.2,
    tags: ["String"],
    likes: 3456,
    submissions: 5600000,
    description: "The string PAYPALISHIRING is written in a zigzag pattern on a given number of rows."
  },
  {
    id: 7,
    title: "Reverse Integer",
    difficulty: "Easy",
    status: "not-started",
    acceptance: 27.8,
    tags: ["Math"],
    likes: 4521,
    submissions: 9100000,
    description: "Given a signed 32-bit integer x, return x with its digits reversed."
  },
  {
    id: 8,
    title: "String to Integer (atoi)",
    difficulty: "Medium",
    status: "not-started",
    acceptance: 16.9,
    tags: ["String"],
    likes: 2134,
    submissions: 6700000,
    description: "Implement the myAtoi(string s) function, which converts a string to a 32-bit signed integer."
  },
  {
    id: 9,
    title: "Palindrome Number",
    difficulty: "Easy",
    status: "solved",
    acceptance: 54.7,
    tags: ["Math"],
    likes: 6789,
    submissions: 8900000,
    description: "Given an integer x, return true if x is palindrome integer."
  },
  {
    id: 10,
    title: "Regular Expression Matching",
    difficulty: "Hard",
    status: "locked",
    acceptance: 28.1,
    tags: ["String", "Dynamic Programming", "Recursion"],
    likes: 4567,
    submissions: 3200000,
    description: "Given an input string s and a pattern p, implement regular expression matching with support for '.' and '*'."
  }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy": return "text-green-600 bg-green-100 dark:bg-green-900 dark:text-green-300 border-green-200 dark:border-green-800";
    case "Medium": return "text-yellow-600 bg-yellow-100 dark:bg-yellow-900 dark:text-yellow-300 border-yellow-200 dark:border-yellow-800";
    case "Hard": return "text-red-600 bg-red-100 dark:bg-red-900 dark:text-red-300 border-red-200 dark:border-red-800";
    default: return "text-gray-600 bg-gray-100 dark:bg-gray-900 dark:text-gray-300 border-gray-200 dark:border-gray-800";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "solved": return <CheckCircle className="w-5 h-5 text-green-600" />;
    case "attempted": return <Circle className="w-5 h-5 text-yellow-600 fill-current" />;
    case "locked": return <Lock className="w-5 h-5 text-gray-400" />;
    default: return <Circle className="w-5 h-5 text-gray-400" />;
  }
};

const formatNumber = (num: number) => {
  if (num >= 1000000) {
    return `${(num / 1000000).toFixed(1)}M`;
  } else if (num >= 1000) {
    return `${(num / 1000).toFixed(0)}K`;
  }
  return num.toString();
};

interface ProblemsPageProps {
  onBack?: () => void;
  onProblemSelect?: (problemId: number) => void;
}

export default function ProblemsPage({ onBack, onProblemSelect }: ProblemsPageProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>("all");
  const [selectedStatus, setSelectedStatus] = useState<string>("all");
  const [selectedTag, setSelectedTag] = useState<string>("all");
  const [showFilters, setShowFilters] = useState(false);

  // Get all unique tags
  const allTags = [...new Set(allProblems.flatMap(p => p.tags))].sort();

  // Filter problems based on search and filters
  const filteredProblems = allProblems.filter(problem => {
    const matchesSearch = problem.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         problem.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesDifficulty = selectedDifficulty === "all" || problem.difficulty === selectedDifficulty;
    const matchesStatus = selectedStatus === "all" || problem.status === selectedStatus;
    const matchesTag = selectedTag === "all" || problem.tags.includes(selectedTag);
    
    return matchesSearch && matchesDifficulty && matchesStatus && matchesTag;
  });

  const stats = {
    total: allProblems.length,
    solved: allProblems.filter(p => p.status === "solved").length,
    attempted: allProblems.filter(p => p.status === "attempted").length,
    easy: allProblems.filter(p => p.difficulty === "Easy").length,
    medium: allProblems.filter(p => p.difficulty === "Medium").length,
    hard: allProblems.filter(p => p.difficulty === "Hard").length,
  };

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
              <span className="text-xl font-bold text-foreground">Problems</span>
            </div>
          </div>
          
          <div className="flex items-center space-x-2">
            <span className="text-sm text-muted-foreground">
              {stats.solved} / {stats.total} Solved
            </span>
          </div>
        </div>
      </div>

      <div className="flex-1 flex overflow-hidden">
        {/* Sidebar with Stats */}
        <div className="w-80 border-r bg-card/30 p-6 space-y-6">
          {/* Progress Stats */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Progress</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-2 gap-4 text-center">
                <div>
                  <div className="text-2xl font-bold text-green-600">{stats.solved}</div>
                  <div className="text-xs text-muted-foreground">Solved</div>
                </div>
                <div>
                  <div className="text-2xl font-bold">{stats.total}</div>
                  <div className="text-xs text-muted-foreground">Total</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-green-600">Easy</span>
                  <span>{allProblems.filter(p => p.difficulty === "Easy" && p.status === "solved").length} / {stats.easy}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-yellow-600">Medium</span>
                  <span>{allProblems.filter(p => p.difficulty === "Medium" && p.status === "solved").length} / {stats.medium}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-red-600">Hard</span>
                  <span>{allProblems.filter(p => p.difficulty === "Hard" && p.status === "solved").length} / {stats.hard}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Tags Cloud */}
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Popular Tags</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {allTags.slice(0, 10).map(tag => (
                  <Badge 
                    key={tag} 
                    variant={selectedTag === tag ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => setSelectedTag(selectedTag === tag ? "all" : tag)}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="flex-1 flex flex-col">
          {/* Search and Filters */}
          <div className="border-b p-4 space-y-4">
            <div className="flex items-center space-x-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  placeholder="Search problems..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button 
                variant="outline" 
                onClick={() => setShowFilters(!showFilters)}
                className="flex items-center space-x-2"
              >
                <Filter className="w-4 h-4" />
                <span>Filters</span>
                <ChevronDown className={`w-4 h-4 transition-transform ${showFilters ? 'rotate-180' : ''}`} />
              </Button>
            </div>

            {showFilters && (
              <div className="flex items-center space-x-4 p-4 bg-muted/50 rounded-lg">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">Difficulty:</span>
                  <select 
                    value={selectedDifficulty} 
                    onChange={(e) => setSelectedDifficulty(e.target.value)}
                    className="text-sm bg-transparent border rounded px-2 py-1"
                  >
                    <option value="all">All</option>
                    <option value="Easy">Easy</option>
                    <option value="Medium">Medium</option>
                    <option value="Hard">Hard</option>
                  </select>
                </div>
                
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">Status:</span>
                  <select 
                    value={selectedStatus} 
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="text-sm bg-transparent border rounded px-2 py-1"
                  >
                    <option value="all">All</option>
                    <option value="solved">Solved</option>
                    <option value="attempted">Attempted</option>
                    <option value="not-started">Not Started</option>
                  </select>
                </div>

                <Button 
                  variant="outline" 
                  size="sm"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedDifficulty("all");
                    setSelectedStatus("all");
                    setSelectedTag("all");
                  }}
                >
                  Clear
                </Button>
              </div>
            )}
          </div>

          {/* Problems List */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="space-y-2">
              {filteredProblems.map((problem) => (
                <Card 
                  key={problem.id} 
                  className="hover:bg-muted/50 transition-colors cursor-pointer"
                  onClick={() => onProblemSelect?.(problem.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4 flex-1 min-w-0">
                        <div className="flex-shrink-0">
                          {getStatusIcon(problem.status)}
                        </div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center space-x-3">
                            <span className="font-medium truncate">
                              {problem.id}. {problem.title}
                            </span>
                            <Badge className={`${getDifficultyColor(problem.difficulty)} flex-shrink-0`}>
                              {problem.difficulty}
                            </Badge>
                          </div>
                          
                          <div className="flex items-center space-x-4 mt-2 text-sm text-muted-foreground">
                            <div className="flex items-center space-x-1">
                              <Star className="w-3 h-3" />
                              <span>{formatNumber(problem.likes)}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <Clock className="w-3 h-3" />
                              <span>{formatNumber(problem.submissions)} submissions</span>
                            </div>
                            <span>{problem.acceptance}% acceptance</span>
                          </div>
                          
                          <div className="flex flex-wrap gap-1 mt-2">
                            {problem.tags.slice(0, 3).map((tag) => (
                              <Badge key={tag} variant="outline" className="text-xs">
                                {tag}
                              </Badge>
                            ))}
                            {problem.tags.length > 3 && (
                              <span className="text-xs text-muted-foreground">
                                +{problem.tags.length - 3} more
                              </span>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProblems.length === 0 && (
              <div className="text-center py-12">
                <div className="text-muted-foreground">No problems found matching your criteria.</div>
                <Button 
                  variant="outline" 
                  className="mt-4"
                  onClick={() => {
                    setSearchTerm("");
                    setSelectedDifficulty("all");
                    setSelectedStatus("all");
                    setSelectedTag("all");
                  }}
                >
                  Clear Filters
                </Button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

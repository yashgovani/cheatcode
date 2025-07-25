"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Circle, Lock } from "lucide-react";

interface Problem {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  status: "solved" | "attempted" | "locked" | "not-started";
  acceptance: number;
  tags: string[];
}

const problems: Problem[] = [
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    status: "solved",
    acceptance: 54.2,
    tags: ["Array", "Hash Table"]
  },
  {
    id: 2,
    title: "Add Two Numbers",
    difficulty: "Medium", 
    status: "attempted",
    acceptance: 41.8,
    tags: ["Linked List", "Math"]
  },
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    status: "not-started",
    acceptance: 35.7,
    tags: ["Hash Table", "String", "Sliding Window"]
  },
  {
    id: 4,
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    status: "locked",
    acceptance: 37.9,
    tags: ["Array", "Binary Search", "Divide and Conquer"]
  },
  {
    id: 5,
    title: "Longest Palindromic Substring",
    difficulty: "Medium",
    status: "not-started", 
    acceptance: 33.4,
    tags: ["String", "Dynamic Programming"]
  }
];

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy": return "text-green-600 dark:text-green-400";
    case "Medium": return "text-yellow-600 dark:text-yellow-400";
    case "Hard": return "text-red-600 dark:text-red-400";
    default: return "text-gray-600 dark:text-gray-400";
  }
};

const getStatusIcon = (status: string) => {
  switch (status) {
    case "solved": return <CheckCircle className="w-4 h-4 text-green-600" />;
    case "attempted": return <Circle className="w-4 h-4 text-yellow-600" />;
    case "locked": return <Lock className="w-4 h-4 text-gray-400" />;
    default: return <Circle className="w-4 h-4 text-gray-400" />;
  }
};

interface ProblemListProps {
  selectedProblemId?: number;
  onProblemSelect?: (problemId: number) => void;
}

export function ProblemList({ selectedProblemId = 1, onProblemSelect }: ProblemListProps) {
  return (
    <Card className="h-full">
      <CardHeader>
        <CardTitle className="text-lg">Problems</CardTitle>
      </CardHeader>
      <CardContent className="p-0">
        <div className="space-y-1">
          {problems.map((problem) => (
            <Button
              key={problem.id}
              variant={selectedProblemId === problem.id ? "secondary" : "ghost"}
              className="w-full justify-start p-3 h-auto"
              onClick={() => onProblemSelect?.(problem.id)}
              disabled={problem.status === "locked"}
            >
              <div className="flex items-start space-x-3 w-full">
                <div className="flex-shrink-0 mt-0.5">
                  {getStatusIcon(problem.status)}
                </div>
                
                <div className="flex-1 text-left space-y-1">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium truncate pr-2 max-w-[200px] overflow-hidden text-ellipsis whitespace-nowrap">
                      {problem.id}. {problem.title}
                    </span>
                    <span className={`text-xs flex-shrink-0 ${getDifficultyColor(problem.difficulty)}`}>
                      {problem.difficulty}
                    </span>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <div className="flex flex-wrap gap-1 min-w-0">
                      {problem.tags.slice(0, 2).map((tag) => (
                        <Badge key={tag} variant="outline" className="text-xs truncate">
                          {tag}
                        </Badge>
                      ))}
                      {problem.tags.length > 2 && (
                        <span className="text-xs text-muted-foreground flex-shrink-0">
                          +{problem.tags.length - 2}
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-muted-foreground flex-shrink-0 ml-2">
                      {problem.acceptance}%
                    </span>
                  </div>
                </div>
              </div>
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

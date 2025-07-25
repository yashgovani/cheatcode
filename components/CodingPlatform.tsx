"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CodeEditor } from "@/components/ui/code-editor";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { Header, TestResults, ProblemStats } from "@/components/ui/platform-components";
import { Play, RotateCcw, Send, Settings, BookOpen, Code, FileText } from "lucide-react";

interface CodingPlatformProps {
  onNavigate?: (page: "practice" | "problems" | "dashboard") => void;
  onUserProfileClick?: () => void;
}

interface TestCase {
  input: string;
  expected: string;
  actual?: string;
  passed?: boolean;
}

interface Problem {
  id: number;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  description: string;
  examples: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  constraints: string[];
  stats: {
    acceptance: number;
    submissions: number;
    likes: number;
    dislikes: number;
  };
}

const sampleProblem: Problem = {
  id: 3,
  title: "Longest Substring Without Repeating Characters",
  difficulty: "Medium",
  description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

You can return the answer in any order.`,
  examples: [
    {
      input: "nums = [2,7,11,15], target = 9",
      output: "[0,1]",
      explanation: "Because nums[0] + nums[1] == 9, we return [0, 1]."
    },
    {
      input: "nums = [3,2,4], target = 6",
      output: "[1,2]"
    },
    {
      input: "nums = [3,3], target = 6",
      output: "[0,1]"
    }
  ],
  constraints: [
    "2 ≤ nums.length ≤ 10⁴",
    "-10⁹ ≤ nums[i] ≤ 10⁹",
    "-10⁹ ≤ target ≤ 10⁹",
    "Only one valid answer exists."
  ],
  stats: {
    acceptance: 54.2,
    submissions: 12500000,
    likes: 8542,
    dislikes: 245
  }
};

const getDifficultyColor = (difficulty: string) => {
  switch (difficulty) {
    case "Easy": return "text-green-600 dark:text-green-400 border-green-200 dark:border-green-800";
    case "Medium": return "text-yellow-600 dark:text-yellow-400 border-yellow-200 dark:border-yellow-800";
    case "Hard": return "text-red-600 dark:text-red-400 border-red-200 dark:border-red-800";
    default: return "text-gray-600 dark:text-gray-400 border-gray-200 dark:border-gray-800";
  }
};

export default function CodingPlatform({ onNavigate, onUserProfileClick }: CodingPlatformProps) {
  const [code, setCode] = useState(`function twoSum(nums, target) {
    // Write your solution here
    const map = new Map();
    
    for (let i = 0; i < nums.length; i++) {
        const complement = target - nums[i];
        
        if (map.has(complement)) {
            return [map.get(complement), i];
        }
        
        map.set(nums[i], i);
    }
    
    return [];
}`);

  const [output, setOutput] = useState("");
  const [isRunning, setIsRunning] = useState(false);
  const [testResults, setTestResults] = useState<TestCase[]>([]);
  const [showResults, setShowResults] = useState(false);

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput("Running code...");
    setShowResults(false);
    
    // Simulate code execution
    setTimeout(() => {
      const results = [
        {
          input: "nums = [2,7,11,15], target = 9",
          expected: "[0,1]",
          actual: "[0,1]",
          passed: true
        },
        {
          input: "nums = [3,2,4], target = 6", 
          expected: "[1,2]",
          actual: "[1,2]",
          passed: true
        },
        {
          input: "nums = [3,3], target = 6",
          expected: "[0,1]", 
          actual: "[0,1]",
          passed: true
        }
      ];
      
      setTestResults(results);
      setShowResults(true);
      setOutput("✅ All test cases passed!\n\nRuntime: 52 ms\nMemory: 42.1 MB\n\nYour solution beats 95.2% of JavaScript submissions!");
      setIsRunning(false);
    }, 2000);
  };

  const handleSubmit = () => {
    alert("🎉 Solution submitted successfully!\n\nYour solution has been accepted.\nRuntime: 52 ms (beats 95.2%)\nMemory: 42.1 MB (beats 89.7%)");
  };

  const handleReset = () => {
    setCode(`function twoSum(nums, target) {
    // Write your solution here
    
}`);
    setOutput("");
    setTestResults([]);
    setShowResults(false);
  };

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Header */}
      <Header 
        onNavigate={onNavigate}
        onUserProfileClick={onUserProfileClick}
      />

      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          {/* Problem Panel */}
          <ResizablePanel defaultSize={40} minSize={30}>
            <div className="h-full flex flex-col bg-card/30">
              {/* Problem Navigation */}
              <div className="flex items-center justify-between px-6 py-3 border-b">
                <div className="flex items-center space-x-2 flex-1 min-w-0">
                  <Button variant="ghost" size="sm">
                    <BookOpen className="w-4 h-4 mr-2" />
                    Description
                  </Button>
                  <Button variant="ghost" size="sm">
                    <Code className="w-4 h-4 mr-2" />
                    Solutions
                  </Button>
                  <Button variant="ghost" size="sm" className="hidden sm:flex">
                    <FileText className="w-4 h-4 mr-2" />
                    Discuss
                  </Button>
                </div>
                <Button variant="ghost" size="sm" className="flex-shrink-0">
                  <Settings className="w-4 h-4" />
                </Button>
              </div>

              <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 overflow-y-auto flex-1 max-w-full">
                {/* Problem Header */}
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex-1 min-w-0 pr-2">
                      <h1 className="text-xl sm:text-2xl font-bold text-foreground leading-tight">
                        <span className="break-words hyphens-auto">
                          {sampleProblem.id}. {sampleProblem.title}
                        </span>
                      </h1>
                    </div>
                    <div className="flex-shrink-0">
                      <span className={`text-xs sm:text-sm font-medium px-2 sm:px-3 py-1 rounded-full border whitespace-nowrap ${getDifficultyColor(sampleProblem.difficulty)}`}>
                        {sampleProblem.difficulty}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Problem Stats */}
                <ProblemStats
                  difficulty={sampleProblem.difficulty}
                  acceptance={sampleProblem.stats.acceptance}
                  submissions={sampleProblem.stats.submissions}
                  likes={sampleProblem.stats.likes}
                  dislikes={sampleProblem.stats.dislikes}
                />

                {/* Problem Description */}
                <Card className="max-w-full">
                  <CardHeader>
                    <CardTitle className="text-lg">Problem Description</CardTitle>
                  </CardHeader>
                  <CardContent className="max-w-full">
                    <p className="text-sm text-muted-foreground leading-relaxed whitespace-pre-line break-words">
                      {sampleProblem.description}
                    </p>
                  </CardContent>
                </Card>

                {/* Examples */}
                <Card className="max-w-full">
                  <CardHeader>
                    <CardTitle className="text-lg">Examples</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4 max-w-full">
                    {sampleProblem.examples.map((example, index) => (
                      <div key={index} className="space-y-2">
                        <div className="font-medium text-sm">Example {index + 1}:</div>
                        <div className="bg-muted/50 p-3 rounded-md space-y-1 max-w-full overflow-hidden">
                          <div className="text-sm font-mono break-words">
                            <span className="font-medium">Input:</span> {example.input}
                          </div>
                          <div className="text-sm font-mono break-words">
                            <span className="font-medium">Output:</span> {example.output}
                          </div>
                          {example.explanation && (
                            <div className="text-sm text-muted-foreground break-words">
                              <span className="font-medium">Explanation:</span> {example.explanation}
                            </div>
                          )}
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Constraints */}
                <Card className="max-w-full">
                  <CardHeader>
                    <CardTitle className="text-lg">Constraints</CardTitle>
                  </CardHeader>
                  <CardContent className="max-w-full">
                    <ul className="text-sm text-muted-foreground space-y-1">
                      {sampleProblem.constraints.map((constraint, index) => (
                        <li key={index} className="font-mono break-words">• {constraint}</li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </div>
            </div>
          </ResizablePanel>

          <ResizableHandle withHandle />

          {/* Code Editor Panel */}
          <ResizablePanel defaultSize={60} minSize={40}>
            <div className="h-full flex flex-col">
              {/* Code Editor Header */}
              <div className="flex items-center justify-between px-4 py-2 border-b bg-card/50">
                <div className="flex items-center space-x-2">
                  <span className="text-sm font-medium">Solution</span>
                  <select className="text-xs bg-transparent border-none text-muted-foreground">
                    <option>JavaScript</option>
                    <option>Python</option>
                    <option>Java</option>
                    <option>C++</option>
                  </select>
                </div>
                <div className="flex items-center space-x-2">
                  <Button variant="ghost" size="sm" onClick={handleReset}>
                    <RotateCcw className="w-4 h-4 mr-2" />
                    Reset
                  </Button>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={handleRunCode}
                    disabled={isRunning}
                  >
                    <Play className="w-4 h-4 mr-2" />
                    {isRunning ? "Running..." : "Run"}
                  </Button>
                  <Button size="sm" onClick={handleSubmit} className="bg-green-600 hover:bg-green-700">
                    <Send className="w-4 h-4 mr-2" />
                    Submit
                  </Button>
                </div>
              </div>

              {/* Code Editor */}
              <div className="flex-1 flex flex-col">
                <ResizablePanelGroup direction="vertical">
                  <ResizablePanel defaultSize={70} minSize={40}>
                    <div className="h-full p-4">
                      <CodeEditor
                        value={code}
                        onChange={setCode}
                        language="javascript"
                        placeholder="Write your code here..."
                      />
                    </div>
                  </ResizablePanel>

                  <ResizableHandle withHandle />

                  {/* Output Panel */}
                  <ResizablePanel defaultSize={30} minSize={20}>
                    <div className="h-full flex flex-col border-t">
                      <div className="px-4 py-2 border-b bg-card/50">
                        <div className="flex items-center space-x-4">
                          <span className="text-sm font-medium">Console</span>
                          {showResults && (
                            <span className="text-xs text-green-600">All tests passed</span>
                          )}
                        </div>
                      </div>
                      <div className="flex-1 p-4 overflow-y-auto">
                        {showResults ? (
                          <TestResults testCases={testResults} allPassed={true} />
                        ) : (
                          <pre className="text-sm text-muted-foreground whitespace-pre-wrap font-mono">
                            {output || "Run your code to see the output here..."}
                          </pre>
                        )}
                      </div>
                    </div>
                  </ResizablePanel>
                </ResizablePanelGroup>
              </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}

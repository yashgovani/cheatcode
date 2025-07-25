"use client";

import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ResizablePanelGroup, ResizablePanel, ResizableHandle } from "@/components/ui/resizable";
import { ProblemList } from "@/components/ui/problem-list";
import CodingPlatform from "@/components/CodingPlatform";
import { Menu, X } from "lucide-react";

interface CodingPlatformLayoutProps {
  selectedProblemId?: number;
  onNavigate?: (page: "practice" | "problems" | "dashboard") => void;
  onUserProfileClick?: () => void;
}

export default function CodingPlatformLayout({ 
  selectedProblemId = 1, 
  onNavigate,
  onUserProfileClick 
}: CodingPlatformLayoutProps) {
  const [currentProblemId, setCurrentProblemId] = useState(selectedProblemId);
  const [showProblemList, setShowProblemList] = useState(true);

  // Update current problem when prop changes
  useEffect(() => {
    setCurrentProblemId(selectedProblemId);
  }, [selectedProblemId]);

  return (
    <div className="h-screen flex flex-col bg-background">
      {/* Main Content */}
      <div className="flex-1 overflow-hidden">
        <ResizablePanelGroup direction="horizontal" className="h-full">
          {/* Problem List Sidebar */}
          {showProblemList && (
            <>
              <ResizablePanel defaultSize={25} minSize={20} maxSize={35}>
                <div className="h-full flex flex-col">
                  <div className="flex items-center justify-between px-4 py-2 border-b">
                    <span className="text-sm font-medium">Problem Set</span>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      onClick={() => setShowProblemList(false)}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                  <div className="flex-1 p-4">
                    <ProblemList 
                      selectedProblemId={currentProblemId}
                      onProblemSelect={setCurrentProblemId}
                    />
                  </div>
                </div>
              </ResizablePanel>
              <ResizableHandle withHandle />
            </>
          )}

          {/* Main Coding Platform */}
          <ResizablePanel defaultSize={showProblemList ? 75 : 100}>
            <div className="h-full flex flex-col">
              {!showProblemList && (
                <div className="flex items-center px-4 py-2 border-b">
                  <Button 
                    variant="ghost" 
                    size="sm" 
                    onClick={() => setShowProblemList(true)}
                  >
                    <Menu className="w-4 h-4 mr-2" />
                    Problems
                  </Button>
                </div>
              )}
              
              <div className="flex-1">
                <CodingPlatform 
                  onNavigate={onNavigate}
                  onUserProfileClick={onUserProfileClick}
                />
              </div>
            </div>
          </ResizablePanel>
        </ResizablePanelGroup>
      </div>
    </div>
  );
}

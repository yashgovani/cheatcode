"use client";

import { useState } from "react";
import CodingPlatformLayout from "@/components/CodingPlatformLayout";
import UserDashboard from "@/components/UserDashboard";
import ProblemsPage from "@/components/ProblemsPage";

type Page = "practice" | "problems" | "dashboard";

export default function MainApp() {
  const [currentPage, setCurrentPage] = useState<Page>("practice");
  const [selectedProblemId, setSelectedProblemId] = useState(1);

  const navigateToPage = (page: Page) => {
    setCurrentPage(page);
  };

  const handleProblemSelect = (problemId: number) => {
    setSelectedProblemId(problemId);
    setCurrentPage("practice");
  };

  const handleUserProfileClick = () => {
    setCurrentPage("dashboard");
  };

  switch (currentPage) {
    case "dashboard":
      return (
        <UserDashboard onBack={() => setCurrentPage("practice")} />
      );
    
    case "problems":
      return (
        <ProblemsPage 
          onBack={() => setCurrentPage("practice")}
          onProblemSelect={handleProblemSelect}
        />
      );
    
    case "practice":
    default:
      return (
        <CodingPlatformLayout 
          selectedProblemId={selectedProblemId}
          onNavigate={navigateToPage}
          onUserProfileClick={handleUserProfileClick}
        />
      );
  }
}

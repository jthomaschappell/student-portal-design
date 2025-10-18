import { useState } from "react";
import { Header } from "./components/Header";
import { Sidebar } from "./components/Sidebar";
import { Dashboard } from "./components/Dashboard";
import { Courses } from "./components/Courses";
import { Schedule } from "./components/Schedule";
import { Assignments } from "./components/Assignments";
import { Grades } from "./components/Grades";
import { Classmates } from "./components/Classmates";
import { Settings } from "./components/Settings";

export default function App() {
  const [activeTab, setActiveTab] = useState("dashboard");

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <Dashboard />;
      case "courses":
        return <Courses />;
      case "schedule":
        return <Schedule />;
      case "assignments":
        return <Assignments />;
      case "grades":
        return <Grades />;
      case "classmates":
        return <Classmates />;
      case "settings":
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="flex flex-col h-screen bg-[#f5f5f5]">
      <Header />
      <div className="flex flex-1 overflow-hidden">
        <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
        <main className="flex-1 overflow-auto">
          <div className="container mx-auto p-6 max-w-7xl">
            {renderContent()}
          </div>
        </main>
      </div>
    </div>
  );
}

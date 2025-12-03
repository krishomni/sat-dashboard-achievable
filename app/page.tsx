"use client";

import { useState } from "react";
import ProgressOverview from "./components/ProgressOverview";
import SectionBreakdown from "./components/SectionBreakdown";
import StudyStreak from "./components/StudyStreak";
import UpcomingSession from "./components/UpcomingSession";
import WeakAreas from "./components/WeakAreas";
import PracticeTests from "./components/PracticeTests";

// Mock data representing a learner halfway through SAT prep
const mockStudentData = {
  name: "Alex",
  overallProgress: 58, // percentage
  studyStreak: 12, // days
  totalStudyHours: 47,
  targetTestDate: "March 15, 2025",
  currentScore: 1280,
  targetScore: 1450,
  initialScore: 1100,
  sections: {
    readingWriting: {
      progress: 62,
      score: 650,
      modules: [
        { name: "Reading Comprehension", completed: 8, total: 12, mastery: 75 },
        { name: "Grammar & Usage", completed: 10, total: 12, mastery: 83 },
        { name: "Rhetoric & Analysis", completed: 5, total: 10, mastery: 50 },
      ],
    },
    math: {
      progress: 54,
      score: 630,
      modules: [
        { name: "Algebra", completed: 9, total: 14, mastery: 64 },
        { name: "Advanced Math", completed: 6, total: 12, mastery: 50 },
        { name: "Problem Solving", completed: 7, total: 10, mastery: 70 },
        { name: "Geometry", completed: 4, total: 8, mastery: 50 },
      ],
    },
  },
  weakAreas: [
    { topic: "Quadratic Functions", accuracy: 45, questionsAttempted: 22 },
    { topic: "Reading Charts & Data", accuracy: 52, questionsAttempted: 18 },
    { topic: "Passage-Based Evidence", accuracy: 58, questionsAttempted: 31 },
  ],
  practiceTests: [
    { date: "Nov 15", score: 1180, readingWriting: 600, math: 580 },
    { date: "Nov 29", score: 1240, readingWriting: 630, math: 610 },
    { date: "Dec 13", score: 1280, readingWriting: 650, math: 630 },
  ],
  nextSession: {
    topic: "Advanced Math: Exponential Functions",
    duration: 45,
    type: "New Content",
  },
};

export default function Dashboard() {
  const [selectedView, setSelectedView] = useState<"overview" | "practice">(
    "overview"
  );

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="header-gradient border-b border-accent/20">
        <div className="max-w-7xl mx-auto px-6 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-primary mb-1">
                Welcome back, {mockStudentData.name}
              </h1>
              <p className="text-secondary text-sm">
                {mockStudentData.studyStreak} day streak · Test in{" "}
                {Math.ceil(
                  (new Date(mockStudentData.targetTestDate).getTime() -
                    new Date().getTime()) /
                    (1000 * 60 * 60 * 24)
                )}{" "}
                days
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setSelectedView("overview")}
                className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                  selectedView === "overview"
                    ? "bg-accent text-white shadow-glow"
                    : "text-secondary hover:text-primary hover:bg-surface-hover"
                }`}
              >
                Overview
              </button>
              <button
                onClick={() => setSelectedView("practice")}
                className={`px-5 py-2.5 rounded-lg font-medium transition-all ${
                  selectedView === "practice"
                    ? "bg-accent text-white shadow-glow"
                    : "text-secondary hover:text-primary hover:bg-surface-hover"
                }`}
              >
                Practice Tests
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {selectedView === "overview" ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Main Progress */}
            <div className="lg:col-span-2 space-y-6">
              <ProgressOverview data={mockStudentData} />
              <SectionBreakdown sections={mockStudentData.sections} />
              <WeakAreas areas={mockStudentData.weakAreas} />
            </div>

            {/* Right Column - Sidebar */}
            <div className="space-y-6">
              <UpcomingSession session={mockStudentData.nextSession} />
              <StudyStreak
                streak={mockStudentData.studyStreak}
                totalHours={mockStudentData.totalStudyHours}
              />
              <PracticeTests tests={mockStudentData.practiceTests} compact />
            </div>
          </div>
        ) : (
          <div className="max-w-4xl mx-auto">
            <PracticeTests
              tests={mockStudentData.practiceTests}
              compact={false}
            />
          </div>
        )}
      </main>
    </div>
  );
}

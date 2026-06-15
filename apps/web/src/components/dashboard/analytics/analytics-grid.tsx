"use client";

import { useAppSelector } from "@/stores/hooks";
import { Brain, Code2, Mic, Trophy } from "lucide-react";

import AnalyticsCard from "./analytics-card";

const AnalyticsGrid = () => {
  const sessions = useAppSelector((state) => state.history.sessions);

  const totalInterviews = sessions.length;

  const averageScore =
    sessions.length > 0
      ? Math.round(
          sessions.reduce((acc, session) => acc + session.readinessScore, 0) /
            sessions.length,
        )
      : 0;

  const latestScore = sessions[0]?.readinessScore ?? 0;

  const analyticsData = [
    {
      title: "Mock Interviews",
      value: totalInterviews.toString(),
      description: "Completed AI-powered interview sessions.",
      icon: Brain,
    },
    {
      title: "Coding Problems",
      value: "0",
      description: "Coding module integration coming soon.",
      icon: Code2,
    },
    {
      title: "Communication",
      value: `${averageScore}%`,
      description: "Average interview performance score.",
      icon: Mic,
    },
    {
      title: "AI Readiness",
      value: `${latestScore}%`,
      description: "Latest interview readiness score.",
      icon: Trophy,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
      {analyticsData.map((item) => (
        <AnalyticsCard
          key={item.title}
          title={item.title}
          value={item.value}
          description={item.description}
          icon={item.icon}
        />
      ))}
    </div>
  );
};

export default AnalyticsGrid;

"use client";

import { useAppSelector } from "@/stores/hooks";

import PerformanceChart from "./performance-chart";
import WeeklyActivityChart from "./weekly-activity-chart";

const AnalyticsOverview = () => {
  const sessions = useAppSelector((state) => state.history.sessions);

  const performanceData = sessions.map((session, index) => ({
    session: `#${index + 1}`,
    score: session.readinessScore,
  }));

  const activityData = sessions.map((session, index) => ({
    session: `#${index + 1}`,
    interviews: 1,
  }));

  return (
    <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
      <PerformanceChart data={performanceData} />

      <WeeklyActivityChart data={activityData} />
    </div>
  );
};

export default AnalyticsOverview;

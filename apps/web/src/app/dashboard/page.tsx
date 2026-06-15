import AnalyticsGrid from "@/components/dashboard/analytics/analytics-grid";
import AnalyticsOverview from "../../components/dashboard/analytics/analytics-overview";
import FeedbackSummary from "@/components/dashboard/feedback/feedback-summary";
import InterviewHistory from "@/components/dashboard/interview/interview-history";

const DashboardPage = () => {
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h2 className="text-3xl font-bold text-white">
          Welcome Back 👋
        </h2>

        <p className="mt-2 text-slate-400">
          Continue improving your technical interview skills.
        </p>
      </div>

      {/* Analytics Stats */}
      <AnalyticsGrid />

      {/* Charts */}
      <AnalyticsOverview />

      {/* Interview History */}
      <InterviewHistory />

      {/* AI Feedback */}
      <FeedbackSummary />
    </div>
  );
};

export default DashboardPage;
import FeedbackOverview from "@/components/dashboard/feedback/feedback-overview";

const FeedbackPage = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          AI Interview Feedback
        </h1>

        <p className="mt-3 text-slate-400">
          Analyze your interview performance and improve your preparation.
        </p>
      </div>

      {/* Feedback */}
      <FeedbackOverview />
    </div>
  );
};

export default FeedbackPage;
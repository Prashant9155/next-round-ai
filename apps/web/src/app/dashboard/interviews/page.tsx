import InterviewCategories from "@/components/dashboard/interview/interview-categories";

const InterviewsPage = () => {
  return (
    <div className="space-y-8">
      {/* Page Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          Interview Practice
        </h1>

        <p className="mt-3 text-slate-400">
          Simulate real technical interviews and improve your confidence.
        </p>
      </div>

      {/* Categories */}
      <InterviewCategories />
    </div>
  );
};

export default InterviewsPage;
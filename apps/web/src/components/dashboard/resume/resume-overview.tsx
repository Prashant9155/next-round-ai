import ResumeFeedback from "./resume-feedback";
import ResumeScoreCard from "./resume-score-card";

const ResumeOverview = () => {
  return (
    <div className="space-y-8">
      {/* Scores */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <ResumeScoreCard
          title="ATS Score"
          score="89%"
        />

        <ResumeScoreCard
          title="Keyword Match"
          score="84%"
        />

        <ResumeScoreCard
          title="Resume Strength"
          score="91%"
        />
      </div>

      {/* Suggestions */}
      <ResumeFeedback />
    </div>
  );
};

export default ResumeOverview;
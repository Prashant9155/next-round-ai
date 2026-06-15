"use client";

import FeedbackImprovements from "./feedback-improvements";
import FeedbackScoreCard from "./feedback-score-card";
import FeedbackStrengths from "./feedback-strengths";

import { useAppSelector } from "@/stores/hooks";

const FeedbackOverview = () => {
  const feedback = useAppSelector(
    (state) => state.feedback,
  );

  return (
    <div className="space-y-8">
      {/* Scores */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <FeedbackScoreCard
          title="Technical Score"
          score={`${feedback.technicalScore}%`}
          description="Technical understanding based on interview responses."
        />

        <FeedbackScoreCard
          title="Communication"
          score={`${feedback.communicationScore}%`}
          description="Communication and explanation quality during the interview."
        />

        <FeedbackScoreCard
          title="AI Readiness"
          score={`${feedback.readinessScore}%`}
          description="Overall interview readiness score generated from your responses."
        />
      </div>

      {/* Details */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <FeedbackStrengths
          strengths={feedback.strengths}
        />

        <FeedbackImprovements
          improvements={
            feedback.improvements
          }
        />
      </div>
    </div>
  );
};

export default FeedbackOverview;
"use client";

import { useAppSelector } from "@/stores/hooks";

import FeedbackProgress from "./feedback-progress";


const FeedbackSummary = () => {

  const feedback = useAppSelector(
  (state) => state.feedback,
);

const feedbackData = [
  {
    label: "Technical Accuracy",
    value: `${feedback.technicalScore}%`,
  },
  {
    label: "Communication",
    value: `${feedback.communicationScore}%`,
  },
  {
    label: "Problem Solving",
    value: `${feedback.readinessScore}%`,
  },
];

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      {/* Header */}
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            AI Feedback Summary
          </h2>

          <p className="mt-2 text-slate-400">
            Personalized AI analysis based on recent interview sessions.
          </p>
        </div>

        <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 px-5 py-3">
          <p className="text-sm text-blue-300">
            Overall Score
          </p>

          <h3 className="mt-1 text-3xl font-bold text-white">
            {feedback.readinessScore}%
          </h3>
        </div>
      </div>

      {/* Progress List */}
      <div className="mt-8 space-y-6">
        {feedbackData.map((item) => (
          <FeedbackProgress
            key={item.label}
            label={item.label}
            value={item.value}
          />
        ))}
      </div>
    </section>
  );
};

export default FeedbackSummary;
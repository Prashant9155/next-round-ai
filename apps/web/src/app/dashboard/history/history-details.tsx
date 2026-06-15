import FeedbackImprovements from "@/components/dashboard/feedback/feedback-improvements";
import FeedbackScoreCard from "@/components/dashboard/feedback/feedback-score-card";
import FeedbackStrengths from "@/components/dashboard/feedback/feedback-strengths";

import HistoryQuestionCard from "./history-question-card";

type HistoryDetailsProps = {
  session: {
    id: string;
    date: string;

    technicalScore: number;
    communicationScore: number;
    readinessScore: number;

    questions: string[];
    answers: string[];

    strengths: string[];
    improvements: string[];
  };
};

const HistoryDetails = ({
  session,
}: HistoryDetailsProps) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <h1 className="text-3xl font-bold text-white">
          Interview Report
        </h1>

        <p className="mt-2 text-slate-400">
          Session Date: {session.date}
        </p>
      </section>

      {/* Scores */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <FeedbackScoreCard
          title="Technical Score"
          score={`${session.technicalScore}%`}
          description="Technical interview performance."
        />

        <FeedbackScoreCard
          title="Communication"
          score={`${session.communicationScore}%`}
          description="Communication and explanation quality."
        />

        <FeedbackScoreCard
          title="AI Readiness"
          score={`${session.readinessScore}%`}
          description="Overall interview readiness."
        />
      </div>

      {/* Questions */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <h2 className="text-2xl font-bold text-white">
          Questions & Answers
        </h2>

        <div className="mt-6 space-y-4">
          {session.questions.map(
            (question, index) => (
              <HistoryQuestionCard
                key={index}
                question={question}
                answer={
                  session.answers[index] ??
                  "No Answer"
                }
              />
            ),
          )}
        </div>
      </section>

      {/* Feedback */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <FeedbackStrengths
          strengths={session.strengths}
        />

        <FeedbackImprovements
          improvements={
            session.improvements
          }
        />
      </div>
    </div>
  );
};

export default HistoryDetails;
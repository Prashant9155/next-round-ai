"use client";

import { useState, useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/stores/hooks";
import { useRouter } from "next/navigation";

import { fetchInterviewQuestions } from "@/services/interview-service";
import { generateFeedback } from "@/services/feedback-service";
import {
  saveAnswer,
  nextQuestion,
  setQuestions,
} from "@/stores/features/interview/interview-slice";
import { setFeedback } from "@/stores/features/feedback/feedback-slice";
import { addSession } from "@/stores/features/history/history-slice";

// Imported Components
import InterviewAnswerBox from "@/components/dashboard/interview/interview-answer-box";
import InterviewProgress from "@/components/dashboard/interview/interview-progress";
import InterviewQuestion from "@/components/dashboard/interview/interview-question";
import InterviewTimer from "@/components/dashboard/interview/interview-timer";

const SessionPage = () => {
  const dispatch = useAppDispatch();
  const router = useRouter();

  const { answers } = useAppSelector((state) => state.interview);
  const { questions, currentQuestionIndex } = useAppSelector(
    (state) => state.interview,
  );
  const [loading, setLoading] = useState(true);

  const currentQuestion = questions[currentQuestionIndex] ?? "";
  const totalQuestions = questions.length;

  useEffect(() => {
    const loadQuestions = async () => {
      try {
        const data = await fetchInterviewQuestions();
        dispatch(setQuestions(data));
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    loadQuestions();
  }, [dispatch]);

  if (loading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent" />
          <p className="mt-4 text-slate-400">Generating AI Interview...</p>
        </div>
      </div>
    );
  }

  const isCompleted =
    currentQuestionIndex >= totalQuestions && totalQuestions > 0;

  const handleNextQuestion = (answer: string) => {
    dispatch(saveAnswer(answer));

    dispatch(nextQuestion());
  };

  const handleViewFeedback = async () => {
    const result = await generateFeedback(answers);

    dispatch(setFeedback(result));

 dispatch(
  addSession({
    id: crypto.randomUUID(),

    date: new Date().toLocaleDateString(),

    technicalScore:
      result.technicalScore,

    communicationScore:
      result.communicationScore,

    readinessScore:
      result.readinessScore,

    questions,

    answers,

    strengths:
      result.strengths,

    improvements:
      result.improvements,
  }),
);

    router.push("/dashboard/feedback");
  };

  // Interview Completed
  if (isCompleted) {
    return (
      <div className="flex min-h-[70vh] flex-col items-center justify-center text-center">
        <div className="rounded-3xl border border-white/10 bg-white/5 p-10 backdrop-blur-xl">
          <h1 className="text-5xl font-bold text-white">🎉</h1>

          <h2 className="mt-6 text-3xl font-bold text-white">
            Interview Completed
          </h2>

          <p className="mt-4 max-w-xl text-slate-400">
            Great job completing your AI mock interview session. Your feedback
            report will be generated shortly.
          </p>

          <button
            onClick={handleViewFeedback}
            className="mt-8 rounded-xl bg-blue-600 px-6 py-3 text-white"
          >
            Generate Feedback
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col gap-6 xl:flex-row xl:items-center xl:justify-between">
        <div>
          <h1 className="text-4xl font-bold text-white">
            Frontend Mock Interview
          </h1>

          <p className="mt-3 text-slate-400">
            AI-powered React.js interview simulation.
          </p>
        </div>

        <InterviewTimer />
      </div>

      {/* Progress */}
      <InterviewProgress
        current={currentQuestionIndex + 1}
        total={totalQuestions}
      />

      {/* Question */}
      <InterviewQuestion question={currentQuestion} />

      {/* Answer */}
      <InterviewAnswerBox onNext={handleNextQuestion} />
    </div>
  );
};

export default SessionPage;

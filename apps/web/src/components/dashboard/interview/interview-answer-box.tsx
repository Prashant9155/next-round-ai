"use client";

import { useState } from "react";

type InterviewAnswerBoxProps = {
  onNext: (answer: string) => void;
};

const InterviewAnswerBox = ({ onNext }: InterviewAnswerBoxProps) => {
  const [answer, setAnswer] = useState("");

  const handleNext = () => {
    if (!answer.trim()) return;
    
    onNext(answer);
    setAnswer("");
  };

  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-2xl font-bold text-white">Your Answer</h3>

          <p className="mt-2 text-slate-400">
            Write your interview response below.
          </p>
        </div>

        <button
          onClick={handleNext}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Next Question
        </button>
      </div>

      {/* Textarea */}
      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Type your answer here..."
        className="mt-6 min-h-[220px] w-full rounded-2xl border border-white/10 bg-slate-950/60 p-5 text-white outline-none transition focus:border-blue-500"
      />
    </div>
  );
};

export default InterviewAnswerBox;

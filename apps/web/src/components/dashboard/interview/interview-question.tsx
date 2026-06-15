type InterviewQuestionProps = {
  question: string;
};

const InterviewQuestion = ({
  question,
}: InterviewQuestionProps) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <p className="text-sm uppercase tracking-wider text-blue-400">
        AI Interview Question
      </p>

      <h2 className="mt-4 text-2xl font-bold leading-10 text-white">
        {question}
      </h2>
    </div>
  );
};

export default InterviewQuestion;
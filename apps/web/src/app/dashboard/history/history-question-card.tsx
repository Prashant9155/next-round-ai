type Props = {
  question: string;
  answer: string;
};

const HistoryQuestionCard = ({
  question,
  answer,
}: Props) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
      <h3 className="font-semibold text-white">
        {question}
      </h3>

      <p className="mt-4 text-slate-300">
        {answer}
      </p>
    </div>
  );
};

export default HistoryQuestionCard;
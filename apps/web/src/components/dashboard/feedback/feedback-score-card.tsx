type FeedbackScoreCardProps = {
  title: string;
  score: string;
  description: string;
};

const FeedbackScoreCard = ({
  title,
  score,
  description,
}: FeedbackScoreCardProps) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h2 className="mt-4 text-5xl font-bold text-white">
        {score}
      </h2>

      <p className="mt-4 leading-7 text-slate-400">
        {description}
      </p>
    </div>
  );
};

export default FeedbackScoreCard;
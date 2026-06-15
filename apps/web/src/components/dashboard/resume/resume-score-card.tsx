type ResumeScoreCardProps = {
  title: string;
  score: string;
};

const ResumeScoreCard = ({
  title,
  score,
}: ResumeScoreCardProps) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h2 className="mt-4 text-5xl font-bold text-white">
        {score}
      </h2>
    </div>
  );
};

export default ResumeScoreCard;
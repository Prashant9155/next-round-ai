type FeedbackImprovementsProps = {
  improvements: string[];
};

const FeedbackImprovements = ({
  improvements,
}: FeedbackImprovementsProps) => {
  return (
    <div className="rounded-3xl border border-yellow-500/20 bg-yellow-500/5 p-6">
      <h3 className="text-2xl font-bold text-white">
        Improvements
      </h3>

      <div className="mt-5 space-y-4">
        {improvements.map((item) => (
          <div
            key={item}
            className="rounded-xl bg-white/5 p-4 text-slate-300"
          >
            ⚡ {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackImprovements;
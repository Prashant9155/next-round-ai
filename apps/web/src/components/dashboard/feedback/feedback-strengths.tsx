type FeedbackStrengthsProps = {
  strengths: string[];
};

const FeedbackStrengths = ({
  strengths,
}: FeedbackStrengthsProps) => {
  return (
    <div className="rounded-3xl border border-green-500/20 bg-green-500/5 p-6">
      <h3 className="text-2xl font-bold text-white">
        Strengths
      </h3>

      <div className="mt-5 space-y-4">
        {strengths.map((item) => (
          <div
            key={item}
            className="rounded-xl bg-white/5 p-4 text-slate-300"
          >
            ✅ {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeedbackStrengths;
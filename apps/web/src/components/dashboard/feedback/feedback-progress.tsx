type FeedbackProgressProps = {
  label: string;
  value: string;
};

const FeedbackProgress = ({
  label,
  value,
}: FeedbackProgressProps) => {
  return (
    <div>
      {/* Top */}
      <div className="mb-2 flex items-center justify-between">
        <span className="text-sm text-slate-300">
          {label}
        </span>

        <span className="text-sm font-medium text-blue-400">
          {value}
        </span>
      </div>

      {/* Progress */}
      <div className="h-2 rounded-full bg-slate-700">
        <div
          className="h-2 rounded-full bg-blue-500"
          style={{
            width: value,
          }}
        />
      </div>
    </div>
  );
};

export default FeedbackProgress;
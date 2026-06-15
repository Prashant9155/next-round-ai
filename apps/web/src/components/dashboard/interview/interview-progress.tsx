type InterviewProgressProps = {
  current: number;
  total: number;
};

const InterviewProgress = ({
  current,
  total,
}: InterviewProgressProps) => {
  const percentage =
    (current / total) * 100;

  return (
    <div>
      {/* Top */}
      <div className="mb-3 flex items-center justify-between">
        <p className="text-sm text-slate-400">
          Interview Progress
        </p>

        <p className="text-sm text-white">
          {current}/{total}
        </p>
      </div>

      {/* Bar */}
      <div className="h-2 rounded-full bg-slate-700">
        <div
          className="h-2 rounded-full bg-blue-500 transition-all duration-300"
          style={{
            width: `${percentage}%`,
          }}
        />
      </div>
    </div>
  );
};

export default InterviewProgress;
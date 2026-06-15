"use client";

type CodingActionsProps = {
  problemId: string;
};

const CodingActions = ({
  problemId,
}: CodingActionsProps) => {
  const handleRun = () => {
    alert("Code executed");
  };

  const handleSubmit = () => {
    alert("Solution submitted");
  };

  return (
    <div className="flex gap-4">
      <button
        onClick={handleRun}
        className="rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-white"
      >
        Run Code
      </button>

      <button
        onClick={handleSubmit}
        className="rounded-xl bg-blue-600 px-5 py-3 text-white"
      >
        Submit Solution
      </button>
    </div>
  );
};

export default CodingActions;
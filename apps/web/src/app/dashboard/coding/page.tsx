import CodingStats from "@/components/dashboard/coding/coding-stats";
import SolvedProblems from "@/components/dashboard/coding/solved-problems";

const CodingPage = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white">
          Coding Practice
        </h1>

        <p className="mt-2 text-slate-400">
          Improve your DSA and frontend interview skills.
        </p>
      </div>

      {/* Stats */}
      <CodingStats />

      {/* Problems */}
      <SolvedProblems />
    </div>
  );
};

export default CodingPage;
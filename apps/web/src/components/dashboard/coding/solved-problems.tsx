"use client";

import { useAppSelector } from "@/stores/hooks";
import ProblemCard from "./problem-card";



const SolvedProblems = () => {

  const problems = useAppSelector(
  (state) => state.coding.problems,
);

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">
            Coding Practice
          </h2>

          <p className="mt-2 text-slate-400">
            Track your coding interview preparation.
          </p>
        </div>

        <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white">
          View All
        </button>
      </div>

      {/* Problems */}
      <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2 xl:grid-cols-3">
        {problems.map((problem) => (
          <ProblemCard
            key={problem.title}
             id = {problem.id}
            title={problem.title}
            difficulty={problem.difficulty}
            category={problem.category}
            status={problem.status}
          />
        ))}
      </div>
    </section>
  );
};

export default SolvedProblems;
"use client";

import { useAppSelector } from "@/stores/hooks";

const CodingStats = () => {
  const problems = useAppSelector(
    (state) => state.coding.problems,
  );

  const solved =
    problems.filter(
      (item) => item.status === "Solved",
    ).length;

  const inProgress =
    problems.filter(
      (item) =>
        item.status === "In Progress",
    ).length;

  const accuracy =
    problems.length > 0
      ? Math.round(
          (solved /
            problems.length) *
            100,
        )
      : 0;

  const stats = [
    {
      label: "Problems Solved",
      value: solved,
    },
    {
      label: "In Progress",
      value: inProgress,
    },
    {
      label: "Accuracy",
      value: `${accuracy}%`,
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-2xl border border-white/10 bg-white/5 p-6"
        >
          <p className="text-sm text-slate-400">
            {item.label}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-white">
            {item.value}
          </h3>
        </div>
      ))}
    </div>
  );
};

export default CodingStats;
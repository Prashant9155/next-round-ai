"use client";

import { useParams } from "next/navigation";

import { useAppSelector } from "@/stores/hooks";

import CodingProblemDetails from "@/components/dashboard/coding/coding-problem-details";

const CodingProblemPage = () => {
  const { id } = useParams();

  const problem = useAppSelector(
    (state) =>
      state.coding.problems.find(
        (item) => item.id === id,
      ),
  );

  if (!problem) {
    return (
      <div className="rounded-3xl border border-white/10 bg-white/5 p-8 text-center text-white">
        Problem not found
      </div>
    );
  }

  return (
    <CodingProblemDetails
      problem={problem}
    />
  );
};

export default CodingProblemPage;
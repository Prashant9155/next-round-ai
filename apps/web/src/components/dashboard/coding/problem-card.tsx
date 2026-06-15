"use client";
import { useAppDispatch } from "@/stores/hooks";
import { updateProblemStatus } from "@/stores/features/coding/coding-slice";
import Link from "next/link";

type ProblemCardProps = {
  id: string;
  title: string;
  difficulty: "Easy" | "Medium" | "Hard";
  category: string;
  status: string;
};

const difficultyStyles = {
  Easy: "text-green-400 bg-green-500/10",
  Medium: "text-yellow-400 bg-yellow-500/10",
  Hard: "text-red-400 bg-red-500/10",
};

const ProblemCard = ({
  title,
  difficulty,
  category,
  status,
  id,
}: ProblemCardProps) => {
  const dispatch = useAppDispatch();

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-blue-500/30">
      {/* Top */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-lg font-semibold text-white">{title}</h3>

          <p className="mt-2 text-sm text-slate-400">{category}</p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${difficultyStyles[difficulty]}`}
        >
          {difficulty}
        </span>
      </div>

      {/* Bottom */}
      <div className="mt-5 flex items-center justify-between">
        <span className="text-sm text-blue-400">{status}</span>

        <Link
          href={`/dashboard/coding/${id}`}
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm text-white"
        >
          Open
        </Link>
      </div>
    </div>
  );
};

export default ProblemCard;

import Link from "next/link";
type InterviewCategoryCardProps = {
  title: string;
  description: string;
  difficulty: "Easy" | "Medium" | "Hard";
  duration: string;
  type: string;
};

const difficultyStyles = {
  Easy: "bg-green-500/10 text-green-400",
  Medium: "bg-yellow-500/10 text-yellow-400",
  Hard: "bg-red-500/10 text-red-400",
};

const InterviewCategoryCard = ({
  title,
  description,
  difficulty,
  duration,
  type
}: InterviewCategoryCardProps) => {
  return (
    <div className="group rounded-3xl border border-white/10 bg-white/5 p-6 transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30">
      {/* Top */}
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="text-2xl font-bold text-white">{title}</h3>

          <p className="mt-3 leading-7 text-slate-400">{description}</p>
        </div>

        <span
          className={`rounded-full px-3 py-1 text-xs font-medium ${difficultyStyles[difficulty]}`}
        >
          {difficulty}
        </span>
      </div>

      {/* Meta */}
      <div className="mt-6 flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-500">Estimated Duration</p>

          <p className="mt-1 text-white">{duration}</p>
        </div>

        <Link
          href={`/dashboard/interviews/session?type=${type}`}
          className="rounded-xl bg-blue-600 px-5 py-3 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Start Interview
        </Link>
      </div>
    </div>
  );
};

export default InterviewCategoryCard;

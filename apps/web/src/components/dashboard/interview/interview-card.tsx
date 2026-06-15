import Link from "next/link";

type InterviewCardProps = {
  id: string;
  title: string;
  date: string;
  score: string;
  status: string;
};

const InterviewCard = ({
  id,
  title,
  date,
  score,
  status,
}: InterviewCardProps) => {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 transition-all duration-300 hover:border-blue-500/30 md:flex-row md:items-center md:justify-between">
      <div>
        <h3 className="text-lg font-semibold text-white">
          {title}
        </h3>

        <p className="mt-2 text-sm text-slate-400">
          {date}
        </p>
      </div>

      <div className="flex items-center gap-6">
        <div>
          <p className="text-sm text-slate-400">
            Score
          </p>

          <h3 className="text-xl font-bold text-blue-400">
            {score}
          </h3>
        </div>

        <div className="rounded-full bg-green-500/10 px-4 py-2 text-sm text-green-400">
          {status}
        </div>

        <Link
          href={`/dashboard/history/${id}`}
          className="rounded-xl bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          View Report
        </Link>
      </div>
    </div>
  );
};

export default InterviewCard;
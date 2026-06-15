import CodingDescription from "./coding-description";
import CodingEditor from "./coding-editor";
import CodingActions from "./coding-actions";

type CodingProblemDetailsProps = {
  problem: {
    id: string;
    title: string;
    difficulty: string;
    category: string;
    description: string;
    examples: string[];
  };
};

const CodingProblemDetails = ({
  problem,
}: CodingProblemDetailsProps) => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white">
              {problem.title}
            </h1>

            <p className="mt-2 text-slate-400">
              {problem.category}
            </p>
          </div>

          <span className="w-fit rounded-full bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-400">
            {problem.difficulty}
          </span>
        </div>
      </section>

      {/* Description */}
      <CodingDescription
        description={
          problem.description
        }
        examples={problem.examples}
      />

      {/* Editor */}
      <CodingEditor />

      {/* Actions */}
      <CodingActions
        problemId={problem.id}
      />
    </div>
  );
};

export default CodingProblemDetails;
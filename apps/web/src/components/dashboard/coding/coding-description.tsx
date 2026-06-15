type CodingDescriptionProps = {
  description: string;
  examples: string[];
};

const CodingDescription = ({
  description,
  examples,
}: CodingDescriptionProps) => {
  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="text-2xl font-bold text-white">
        Problem Description
      </h2>

      <p className="mt-4 leading-7 text-slate-300">
        {description}
      </p>

      <div className="mt-6 space-y-4">
        {examples.map(
          (example, index) => (
            <div
              key={index}
              className="rounded-xl bg-slate-900 p-4 font-mono text-sm text-slate-300"
            >
              {example}
            </div>
          ),
        )}
      </div>
    </section>
  );
};

export default CodingDescription;
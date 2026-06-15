const suggestions = [
  "Add more measurable project achievements.",
  "Improve keyword optimization for ATS systems.",
  "Add stronger frontend architecture experience.",
];

const ResumeFeedback = () => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6">
      <h3 className="text-2xl font-bold text-white">
        AI Suggestions
      </h3>

      <div className="mt-6 space-y-4">
        {suggestions.map((item) => (
          <div
            key={item}
            className="rounded-2xl bg-white/5 p-4 text-slate-300"
          >
            ⚡ {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ResumeFeedback;
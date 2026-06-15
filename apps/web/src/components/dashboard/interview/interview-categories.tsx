import InterviewCategoryCard from "./interview-category-card";

const interviewCategories = [
  {
    title: "Frontend Interview",
    description:
      "Practice React.js, JavaScript, HTML, CSS, and frontend system design interviews.",
    difficulty: "Medium" as const,
    duration: "25 Minutes",
    type: "frontend",
  },
  {
    title: "DSA Interview",
    description:
      "Solve algorithmic and data structure problems in real interview scenarios.",
    difficulty: "Hard" as const,
    duration: "45 Minutes",
    type: "dsa",
  },
  {
    title: "Behavioral Round",
    description:
      "Improve communication, confidence, and HR interview performance.",
    difficulty: "Easy" as const,
    duration: "20 Minutes",
    type: "behavioral",
  },
];

const InterviewCategories = () => {
  return (
    <section className="space-y-6">
      {/* Header */}
      <div>
        <h2 className="text-3xl font-bold text-white">AI Mock Interviews</h2>

        <p className="mt-2 text-slate-400">
          Choose a category and start practicing with AI-powered interview
          sessions.
        </p>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        {interviewCategories.map((category) => (
          <InterviewCategoryCard
            key={category.title}
            title={category.title}
            description={category.description}
            difficulty={category.difficulty}
            duration={category.duration}
            type={category.type}
          />
        ))}
      </div>
    </section>
  );
};

export default InterviewCategories;

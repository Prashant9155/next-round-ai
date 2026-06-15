import Container from "../common/container";
import DashboardPreviewCard from "./dashboard-preview-card";

const DashboardPreviewSection = () => {
  return (
    <section id="dashboard" className="relative overflow-hidden bg-slate-950 py-24 text-white">
      {/* Glow */}
      <div className="absolute right-0 top-0 h-[400px] w-[400px] rounded-full bg-blue-500/10 blur-3xl" />

      <Container>
        <div className="relative">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              Dashboard Preview
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Track Your Interview Preparation Progress
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              Personalized analytics, interview history, AI feedback,
              and coding performance — all in one dashboard.
            </p>
          </div>

          {/* Dashboard Preview */}
          <div className="mt-20 rounded-3xl border border-white/10 bg-white/5 p-6 shadow-2xl backdrop-blur-xl lg:p-8">
            {/* Top Header */}
            <div className="flex flex-col gap-4 border-b border-white/10 pb-6 md:flex-row md:items-center md:justify-between">
              <div>
                <h3 className="text-2xl font-bold text-white">
                  Welcome Back, Prashant 👋
                </h3>

                <p className="mt-2 text-slate-400">
                  Continue improving your interview preparation.
                </p>
              </div>

              <div className="rounded-2xl border border-blue-500/20 bg-blue-500/10 px-5 py-3">
                <p className="text-sm text-blue-300">
                  AI Readiness Score
                </p>

                <h3 className="mt-1 text-3xl font-bold text-white">
                  92%
                </h3>
              </div>
            </div>

            {/* Analytics Grid */}
            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
              <DashboardPreviewCard
                title="Mock Interviews"
                value="48"
                description="Completed AI-powered technical interviews."
              />

              <DashboardPreviewCard
                title="Coding Accuracy"
                value="87%"
                description="JavaScript and React interview performance."
              />

              <DashboardPreviewCard
                title="Communication"
                value="91%"
                description="Speaking confidence and clarity score."
              />

              <DashboardPreviewCard
                title="DSA Progress"
                value="120+"
                description="Coding problems solved successfully."
              />
            </div>

            {/* Bottom Panels */}
            <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
              {/* Interview History */}
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-white">
                    Recent Interviews
                  </h3>

                  <span className="text-sm text-blue-400">
                    View All
                  </span>
                </div>

                <div className="mt-6 space-y-4">
                  {[
                    "React.js Interview",
                    "JavaScript Fundamentals",
                    "System Design Round",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between rounded-xl bg-white/5 px-4 py-3"
                    >
                      <span className="text-slate-300">
                        {item}
                      </span>

                      <span className="text-sm text-green-400">
                        Completed
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Feedback */}
              <div className="rounded-2xl border border-white/10 bg-slate-900/70 p-6">
                <h3 className="text-lg font-semibold text-white">
                  AI Feedback Summary
                </h3>

                <div className="mt-6 space-y-5">
                  {[
                    {
                      label: "Technical Accuracy",
                      value: "85%",
                    },
                    {
                      label: "Communication",
                      value: "91%",
                    },
                    {
                      label: "Problem Solving",
                      value: "88%",
                    },
                  ].map((item) => (
                    <div key={item.label}>
                      <div className="mb-2 flex items-center justify-between">
                        <span className="text-sm text-slate-300">
                          {item.label}
                        </span>

                        <span className="text-sm text-blue-400">
                          {item.value}
                        </span>
                      </div>

                      <div className="h-2 rounded-full bg-slate-700">
                        <div
                          className="h-2 rounded-full bg-blue-500"
                          style={{
                            width: item.value,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default DashboardPreviewSection;
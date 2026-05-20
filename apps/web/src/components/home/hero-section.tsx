import Button from "../ui/button";
import Container from "../common/container";

const HeroSection = () => {
  return (
    <section className="relative overflow-hidden bg-slate-950 text-white">
      {/* Glow Effects */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/20 blur-3xl" />

      <div className="absolute bottom-0 left-0 h-[300px] w-[300px] rounded-full bg-cyan-500/10 blur-3xl" />

      <div className="absolute right-0 top-1/3 h-[250px] w-[250px] rounded-full bg-purple-500/10 blur-3xl" />

      {/* Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:60px_60px]" />

      <Container>
        <div className="relative z-10 grid min-h-[90vh] items-center gap-16 pt-8 pb-20 lg:grid-cols-2">
          {/* Left Section */}
          <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
            {/* Badge */}
            <div className="mb-6 rounded-full border border-slate-700 bg-slate-900/80 px-4 py-2 text-xs font-medium tracking-wide text-slate-300 backdrop-blur-md sm:text-sm">
              AI-Powered Interview Preparation Platform
            </div>

            {/* Heading */}
            <h1 className="max-w-2xl text-4xl font-bold leading-tight sm:text-5xl md:text-6xl lg:text-7xl">
              Crack Your Next
              <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
                {" "}
                Tech Interview{" "}
              </span>
              with AI
            </h1>

            {/* Description */}
            <p className="mt-6 max-w-xl text-base leading-7 text-slate-300 sm:text-lg sm:leading-8">
              Practice mock interviews, improve communication,
              and prepare for frontend, backend, and system
              design rounds using AI-powered workflows.
            </p>

            {/* CTA */}
            <div className="mt-10 flex w-full flex-col gap-4 sm:w-auto sm:flex-row">
              <Button title="Start Interview" />

              <Button
                title="Explore Dashboard"
                variant="secondary"
              />
            </div>

            {/* Stats */}
            <div className="mt-14 flex flex-wrap gap-10 border-t border-white/10 pt-8">
              <div>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  10K+
                </h3>

                <p className="text-sm text-slate-400">
                  Interviews Generated
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  500+
                </h3>

                <p className="text-sm text-slate-400">
                  Coding Questions
                </p>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-white sm:text-3xl">
                  AI
                </h3>

                <p className="text-sm text-slate-400">
                  Personalized Feedback
                </p>
              </div>
            </div>
          </div>

          {/* Right Section */}
          <div className="relative hidden items-center justify-center lg:flex">
            {/* Background Glow */}
            <div className="absolute h-[400px] w-[400px] rounded-full bg-blue-500/20 blur-3xl" />

            {/* Main Card */}
            <div className="relative w-full max-w-lg rounded-3xl border border-white/10 bg-slate-900/70 p-6 shadow-[0_20px_80px_rgba(59,130,246,0.15)] backdrop-blur-xl transition duration-500 hover:-translate-y-2">
              {/* Top Dots */}
              <div className="mb-6 flex items-center gap-2">
                <div className="h-3 w-3 rounded-full bg-red-500" />
                <div className="h-3 w-3 rounded-full bg-yellow-500" />
                <div className="h-3 w-3 rounded-full bg-green-500" />
              </div>

              {/* Content */}
              <div className="space-y-4">
                {/* AI Question */}
                <div className="rounded-xl bg-slate-800 p-4">
                  <p className="text-sm text-slate-400">
                    AI Interviewer
                  </p>

                  <p className="mt-2 text-white">
                    Explain the difference between
                    Server Components and Client Components
                    in Next.js.
                  </p>
                </div>

                {/* User Response */}
                <div className="rounded-xl border border-blue-500/20 bg-blue-500/10 p-4">
                  <p className="text-sm text-blue-300">
                    Your Response
                  </p>

                  <p className="mt-2 text-slate-200">
                    Server Components render on the server,
                    reduce bundle size, and improve performance...
                  </p>
                </div>

                {/* Feedback */}
                <div className="rounded-xl bg-slate-800 p-4">
                  <div className="mb-3 flex items-center justify-between">
                    <span className="text-sm text-slate-300">
                      AI Feedback
                    </span>

                    <span className="rounded-full bg-green-500/20 px-3 py-1 text-xs text-green-400">
                      Strong Answer
                    </span>
                  </div>

                  <div className="space-y-2">
                    <div className="h-2 rounded-full bg-slate-700">
                      <div className="h-2 w-[85%] rounded-full bg-blue-500" />
                    </div>

                    <div className="h-2 rounded-full bg-slate-700">
                      <div className="h-2 w-[72%] rounded-full bg-cyan-400" />
                    </div>

                    <div className="h-2 rounded-full bg-slate-700">
                      <div className="h-2 w-[90%] rounded-full bg-purple-400" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating Card Left */}
            <div className="absolute -left-10 top-10 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 shadow-xl backdrop-blur-xl transition hover:-translate-y-1">
              <p className="text-sm text-slate-300">
                React.js Interview
              </p>

              <p className="mt-1 text-xs text-green-400">
                Completed
              </p>
            </div>

            {/* Floating Card Right */}
            <div className="absolute -bottom-6 right-0 rounded-2xl border border-white/10 bg-slate-900/80 px-4 py-3 shadow-xl backdrop-blur-xl transition hover:-translate-y-1">
              <p className="text-sm text-slate-300">
                AI Feedback Score
              </p>

              <p className="mt-1 text-xl font-bold text-blue-400">
                92%
              </p>
            </div>
          </div>
        </div>
      </Container>
       <div className="absolute bottom-0 left-0 h-40 w-full bg-gradient-to-t from-slate-950 to-transparent" />
    </section>
  );
};

export default HeroSection;
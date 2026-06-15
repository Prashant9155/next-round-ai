import Container from "../common/container";
import FeatureCard from "./feature-card";
import { FEATURES } from "@/constants/features";

const FeaturesSection = () => {
  return (
    <section id="features" className="relative overflow-hidden bg-slate-950 py-20 text-white sm:py-24">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

      <Container>
        <div className="relative">
          {/* Section Heading */}
          <div className="mx-auto mb-16 max-w-3xl text-center">
            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              Powerful Features
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Everything You Need to Crack Interviews
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              AI-powered interview preparation tools designed for frontend,
              backend, DSA, communication, and system design rounds.
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {FEATURES.map((feature) => (
              <FeatureCard
                key={feature.title}
                title={feature.title}
                description={feature.description}
                icon={feature.icon}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default FeaturesSection;
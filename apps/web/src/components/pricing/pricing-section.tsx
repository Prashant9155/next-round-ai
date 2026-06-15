import Container from "../common/container";
import PricingCard from "./pricing-card";
import { PRICING_PLANS } from "@/constants/pricing";

const PricingSection = () => {
  return (
    <section id="pricing" className="relative overflow-hidden bg-slate-950 py-24 text-white">
      {/* Background Glow */}
      <div className="absolute left-1/2 top-0 h-[500px] w-[500px] -translate-x-1/2 rounded-full bg-blue-500/10 blur-3xl" />

      <Container>
        <div className="relative">
          {/* Heading */}
          <div className="mx-auto max-w-3xl text-center">
            <span className="rounded-full border border-blue-500/20 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              Pricing
            </span>

            <h2 className="mt-6 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
              Simple Pricing for Every Developer
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-400 sm:text-lg">
              Start preparing for interviews for free and upgrade later
              as your preparation grows.
            </p>
          </div>

          {/* Pricing Grid */}
          <div className="mx-auto mt-20 grid max-w-5xl grid-cols-1 gap-8 md:grid-cols-2">
            {PRICING_PLANS.map((plan) => (
              <PricingCard
                key={plan.title}
                title={plan.title}
                price={plan.price}
                description={plan.description}
                features={plan.features}
                buttonText={plan.buttonText}
                highlighted={plan.highlighted}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
};

export default PricingSection;
import { Check } from "lucide-react";
import Button from "../ui/button";

type PricingCardProps = {
  title: string;
  price: string;
  description: string;
  features: string[];
  buttonText: string;
  highlighted?: boolean;
};

const PricingCard = ({
  title,
  price,
  description,
  features,
  buttonText,
  highlighted,
}: PricingCardProps) => {
  return (
    <div
      className={`relative rounded-3xl border p-8 transition-all duration-300 ${
        highlighted
          ? "border-blue-500/40 bg-blue-500/10 shadow-2xl shadow-blue-500/10"
          : "border-white/10 bg-white/5"
      }`}
    >
      {/* Popular Badge */}
      {highlighted && (
        <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-blue-600 px-4 py-1 text-sm font-medium text-white">
          Popular
        </div>
      )}

      {/* Header */}
      <div>
        <h3 className="text-2xl font-bold text-white">
          {title}
        </h3>

        <div className="mt-4 text-4xl font-extrabold text-white">
          {price}
        </div>

        <p className="mt-4 leading-7 text-slate-400">
          {description}
        </p>
      </div>

      {/* Features */}
      <div className="mt-8 space-y-4">
        {features.map((feature) => (
          <div
            key={feature}
            className="flex items-start gap-3"
          >
            <Check className="mt-1 h-5 w-5 text-blue-400" />

            <span className="text-slate-300">
              {feature}
            </span>
          </div>
        ))}
      </div>

      {/* CTA */}
      <Button
        title={buttonText}
        variant={highlighted ? "primary" : "secondary"}
        className="mt-10 w-full"
      />
    </div>
  );
};

export default PricingCard;
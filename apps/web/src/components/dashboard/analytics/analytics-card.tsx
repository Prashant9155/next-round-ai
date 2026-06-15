import { LucideIcon } from "lucide-react";

type AnalyticsCardProps = {
  title: string;
  value: string;
  description: string;
  icon: LucideIcon;
};

const AnalyticsCard = ({
  title,
  value,
  description,
  icon: Icon,
}: AnalyticsCardProps) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30">
      {/* Top */}
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-slate-400">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold text-white">
            {value}
          </h3>
        </div>

        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/10 text-blue-400">
          <Icon className="h-7 w-7" />
        </div>
      </div>

      {/* Bottom */}
      <p className="mt-5 text-sm leading-6 text-slate-400">
        {description}
      </p>
    </div>
  );
};

export default AnalyticsCard;
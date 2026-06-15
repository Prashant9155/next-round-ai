type DashboardPreviewCardProps = {
  title: string;
  value: string;
  description: string;
};

const DashboardPreviewCard = ({
  title,
  value,
  description,
}: DashboardPreviewCardProps) => {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-blue-500/30">
      <p className="text-sm text-slate-400">
        {title}
      </p>

      <h3 className="mt-3 text-3xl font-bold text-white">
        {value}
      </h3>

      <p className="mt-3 text-sm leading-6 text-slate-400">
        {description}
      </p>
    </div>
  );
};

export default DashboardPreviewCard;
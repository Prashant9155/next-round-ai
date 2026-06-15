"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type WeeklyActivityChartProps = {
  data: {
    session: string;
    interviews: number;
  }[];
};

const WeeklyActivityChart = ({
  data,
}: WeeklyActivityChartProps) => {
  return (
    <div className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      {/* Header */}
      <div>
        <h2 className="text-2xl font-bold text-white">
          Weekly Activity
        </h2>

        <p className="mt-2 text-slate-400">
          Total interview sessions completed.
        </p>
      </div>

      {/* Chart */}
      <div className="mt-8 h-[320px]">
        <ResponsiveContainer
          width="100%"
          height="100%"
        >
          <BarChart data={data}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="#1e293b"
            />

            <XAxis
              dataKey="day"
              stroke="#94a3b8"
            />

            <YAxis stroke="#94a3b8" />

            <Tooltip />

            <Bar
              dataKey="interviews"
              fill="#8b5cf6"
              radius={[8, 8, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default WeeklyActivityChart;
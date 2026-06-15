"use client";

import { useAppSelector } from "@/stores/hooks";
import InterviewCard from "./interview-card";

const InterviewHistory = () => {
  const sessions = useAppSelector((state) => state.history.sessions);

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-white">Recent Interviews</h2>

          <p className="mt-2 text-slate-400">
            Track your latest AI interview sessions.
          </p>
        </div>

        <button className="rounded-xl border border-white/10 bg-white/5 px-4 py-2 text-sm text-slate-300 transition hover:bg-white/10 hover:text-white">
          View All
        </button>
      </div>

      {/* List */}
      <div className="mt-8 space-y-5">
        {sessions.length > 0 ? (
          sessions.map((session) => (
            <InterviewCard
              key={session.id}
              id={session.id}
              title="AI Mock Interview"
              date={session.date}
              score={`${session.readinessScore}%`}
              status="Completed"
            />
          ))
        ) : (
          <div className="rounded-xl border border-dashed border-white/10 p-6 text-center text-slate-400">
            No interview history found.
          </div>
        )}
      </div>
    </section>
  );
};

export default InterviewHistory;

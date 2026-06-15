"use client";

import { useEffect, useState } from "react";

const InterviewTimer = () => {
  const [seconds, setSeconds] =
    useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setSeconds((prev) => prev + 1);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  const minutes = Math.floor(
    seconds / 60,
  );

  const remainingSeconds =
    seconds % 60;

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4">
      <p className="text-sm text-slate-400">
        Interview Timer
      </p>

      <h3 className="mt-2 text-3xl font-bold text-white">
        {String(minutes).padStart(2, "0")}
        :
        {String(
          remainingSeconds,
        ).padStart(2, "0")}
      </h3>
    </div>
  );
};

export default InterviewTimer;
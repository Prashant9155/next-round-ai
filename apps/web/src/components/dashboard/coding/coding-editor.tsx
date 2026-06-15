"use client";

import { useState } from "react";

const CodingEditor = () => {
  const [code, setCode] =
    useState(
      `function solution() {\n\n}`,
    );

  return (
    <section className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">
      <h2 className="mb-4 text-2xl font-bold text-white">
        Code Editor
      </h2>

      <textarea
        value={code}
        onChange={(e) =>
          setCode(e.target.value)
        }
        className="min-h-[350px] w-full rounded-2xl border border-white/10 bg-slate-950 p-4 font-mono text-slate-200 outline-none"
      />
    </section>
  );
};

export default CodingEditor;
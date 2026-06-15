"use client";

import { useState } from "react";

const ResumeUpload = () => {
  const [fileName, setFileName] =
    useState("");

  const handleFileChange = (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];

    if (file) {
      setFileName(file.name);
    }
  };

  return (
    <div className="rounded-3xl border border-dashed border-white/20 bg-white/5 p-10 text-center backdrop-blur-xl">
      <h2 className="text-3xl font-bold text-white">
        Upload Your Resume
      </h2>

      <p className="mt-3 text-slate-400">
        Analyze your resume with AI-powered ATS insights.
      </p>

      {/* Upload */}
      <div className="mt-8">
        <label className="cursor-pointer">
          <input
            type="file"
            accept=".pdf,.doc,.docx"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="rounded-2xl border border-white/10 bg-slate-950/60 px-8 py-10 transition hover:border-blue-500">
            <p className="text-lg text-slate-300">
              Click to upload resume
            </p>

            <p className="mt-2 text-sm text-slate-500">
              PDF or DOCX supported
            </p>
          </div>
        </label>
      </div>

      {/* File Name */}
      {fileName && (
        <div className="mt-6 rounded-2xl border border-green-500/20 bg-green-500/10 p-4 text-green-400">
          Uploaded: {fileName}
        </div>
      )}
    </div>
  );
};

export default ResumeUpload;
import ResumeOverview from "@/components/dashboard/resume/resume-overview";
import ResumeUpload from "@/components/dashboard/resume/resume-upload";

const ResumePage = () => {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div>
        <h1 className="text-4xl font-bold text-white">
          Resume Analyzer
        </h1>

        <p className="mt-3 text-slate-400">
          Upload your resume and get AI-powered ATS feedback.
        </p>
      </div>

      {/* Upload */}
      <ResumeUpload />

      {/* Analysis */}
      <ResumeOverview />
    </div>
  );
};

export default ResumePage;
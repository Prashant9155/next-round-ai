import Button from "@/components/ui/button";

export default function HomePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-950">
      <h1 className="text-5xl font-bold text-white">
        NextRound AI
      </h1>

      <div className="flex gap-4">
        <Button title="Start Interview" />

        <Button
          title="View Dashboard"
          variant="secondary"
        />
      </div>
    </main>
  );
}
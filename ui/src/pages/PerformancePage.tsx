import { PerformanceViewTable } from "@/components/custom/PerformanceViewTable";

export function PerformancePage() {
  return (
    <div>
      <h1 className="text-2xl font-semibold mb-4">Performance View</h1>
      <PerformanceViewTable />
    </div>
  );
}

import GrowthCycleCard from "../components/GrowthCycleCard";
import TentsSummaryCard from "../components/TentsSummaryCard";
import { mockTents } from "../data/mockTents";
import type { GrowthCycle } from "../types/growthCycle";

const currentCycle: GrowthCycle = {
  name: "Cycle #1",
  startDate: new Date("2026-04-15"),
  harvestDate: new Date("2026-07-05"),
};

export default function Dashboard() {
  return (
    <div className="p-4 sm:p-6 max-w-2xl mx-auto flex flex-col gap-4">
      <GrowthCycleCard cycle={currentCycle} />
      <TentsSummaryCard tents={mockTents} />
    </div>
  );
}

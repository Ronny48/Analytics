import Chartey from "@/components/ui/Chartey";
import { ChartPieInteractive } from "@/components/ui/KPI";

const Charts = () => {
  return (
    <div className="mt-4 flex gap-4">
      <Chartey />
      <ChartPieInteractive />
    </div>
  );
};

export default Charts;

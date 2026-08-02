import Navbar from "../components/layout/Navbar";
import KPICard from "../components/layout/KPICard";
import OrderAnalytics from "@/components/layout/OrderAnalytics";
import {
  UserMultiple02Icon,
  ArrowUpRight01Icon,
  ArrowDownLeft01Icon,
  Briefcase01Icon,
  CheckmarkCircle03Icon,
  ArrowTurnForwardIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";

const Overview = () => {
  return (
    <div>
      <div>
        <Navbar />
      </div>
      <div className="p-2 mt-9 mb-3 ml-3 mr-3 grid grid-cols-4 divide-x divide-[#E6EDFF] rounded-md border border-[#E6EDFF]">
        <KPICard
          value="89,935"
          label="Total Users"
          rate="10.2"
          change="+1.01%"
          trend={<HugeiconsIcon icon={ArrowUpRight01Icon} color="green" />}
          icon={<HugeiconsIcon icon={UserMultiple02Icon} color="#1E2253" />}
        />
        <KPICard
          value="23,283.5"
          label="Total Products"
          change="+0.49%"
          rate="3.1"
          trend={<HugeiconsIcon icon={ArrowUpRight01Icon} color="green" />}
          icon={<HugeiconsIcon icon={Briefcase01Icon} color="red" />}
        />
        <KPICard
          value="46,827"
          label="Total Users"
          rate="2.56"
          change="-0.91%"
          trend={<HugeiconsIcon icon={ArrowDownLeft01Icon} color="red" />}
          icon={<HugeiconsIcon icon={CheckmarkCircle03Icon} color="#967FF2" />}
        />
        <KPICard
          value="124,854"
          label="Refunded"
          change="+1.51%"
          rate="7.2"
          trend={<HugeiconsIcon icon={ArrowUpRight01Icon} color="green" />}
          icon={<HugeiconsIcon icon={ArrowTurnForwardIcon} color="#FD981F" />}
        />
      </div>
      <div>
        <OrderAnalytics />
      </div>
    </div>
  );
};

export default Overview;

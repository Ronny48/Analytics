type KpiCardProps = {
  value: string;
  label: string;
  change: string;
  rate: string;
  trend: React.ReactNode;
  icon: React.ReactNode;
};

const KPICard = ({ value, label, change, trend, rate, icon }: KpiCardProps) => {
  return (
    <div className="flex flex-col gap-4 p-2">
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-2xl font-semibold">{value}</h3>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>

        <div className="h-10 w-10 rounded-xl border flex items-center justify-center">
          {icon}
        </div>
      </div>

      <div className="flex items-center gap-2 text-sm">
        <span>{trend}</span>
        <span className=" text-[#7C8DB5]">{rate}</span>
        <span className=" text-[#7C8DB5]">{change}</span>
        <span className=" text-[#7C8DB5]">this week</span>
      </div>
    </div>
  );
};

export default KPICard;

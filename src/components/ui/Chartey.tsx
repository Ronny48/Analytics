"use client";

import * as React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  ChartContainer,
  ChartStyle,
  type ChartConfig,
} from "@/components/ui/Chart";

const data = [
  { month: "Jan", online: 32, offline: 22 },
  { month: "Feb", online: 38, offline: 28 },
  { month: "Mar", online: 52, offline: 38 },
  { month: "Apr", online: 48, offline: 34 },
  { month: "May", online: 50, offline: 32 },
  { month: "Jun", online: 45, offline: 29 },
  { month: "Jul", online: 48, offline: 35 },
];

const chartConfig = {
  offline: {
    label: "Offline orders",
    color: "#0F123F",
  },
  online: {
    label: "Online orders",
    color: "#FE981E",
  },
} satisfies ChartConfig;

const periods = [
  { value: "Weekly", label: "Weekly" },
  { value: "Daily", label: "Daily" },
  { value: "Monthly", label: "Monthly" },
  { value: "Yearly", label: "Yearly" },
];

export default function Chartey() {
  const [period, setPeriod] = React.useState("Monthly");

  return (
    <Card className="w-500">
      <ChartStyle id="orders-analytics" config={chartConfig} />
      <CardHeader className="flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="grid gap-1">
          <CardTitle>Orders Analytics</CardTitle>
        </div>

        <div className="ml-auto flex flex-wrap items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#0F123F]" />
            Offline orders
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#FE981E]" />
            Online orders
          </div>
          <Select value={period} onValueChange={setPeriod}>
            <SelectTrigger
              className="h-9 w-32 rounded-lg pl-2.5"
              aria-label="Change period"
            >
              <SelectValue placeholder="Select period" />
            </SelectTrigger>
            <SelectContent align="end" className="rounded-xl">
              {periods.map((item) => (
                <SelectItem
                  key={item.value}
                  value={item.value}
                  className="rounded-lg"
                >
                  {item.label}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </CardHeader>

      <CardContent className="pt-3">
        <div className="h-[320px] w-full">
          <ChartContainer
            id="orders-analytics"
            config={chartConfig}
            className="h-full w-full"
          >
            <LineChart
              data={data}
              margin={{ top: 18, right: 12, left: 0, bottom: 8 }}
            >
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="var(--color-border)"
              />
              <XAxis
                dataKey="month"
                stroke="var(--color-muted-foreground)"
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                stroke="var(--color-muted-foreground)"
                tickLine={false}
                axisLine={false}
                width={28}
              />
              <Tooltip
                cursor={{
                  stroke: "var(--color-border)",
                  strokeWidth: 20,
                  strokeLinecap: "round",
                }}
                contentStyle={{
                  backgroundColor: "var(--background)",
                  borderColor: "var(--border)",
                  backgroundBlendMode: "hue",
                }}
              />
              <Line
                type="monotone"
                dataKey="offline"
                stroke="var(--color-offline)"
                strokeWidth={3}
                dot={false}
                activeDot={{
                  r: 6,
                  stroke: "var(--background)",
                  strokeWidth: 2,
                }}
              />
              <Line
                type="monotone"
                dataKey="online"
                stroke="var(--color-online)"
                strokeWidth={3}
                dot={false}
                activeDot={{
                  r: 6,
                  stroke: "var(--background)",
                  strokeWidth: 2,
                }}
              />
            </LineChart>
          </ChartContainer>
        </div>
      </CardContent>
    </Card>
  );
}

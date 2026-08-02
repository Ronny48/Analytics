"use client";

import * as React from "react";
import { Label, Pie, PieChart, Sector } from "recharts";
import type { PieSectorShapeProps } from "recharts/types/polar/Pie";
import { MoreHorizontal } from "lucide-react";

import {
  Card,
  CardContent,
  CardHeader,
  CardFooter,
  CardTitle,
} from "@/components/ui/card";
import {
  ChartContainer,
  ChartStyle,
  type ChartConfig,
} from "@/components/ui/Chart";

export const description = "An interactive earnings donut chart";

const earningsData = [
  {
    name: "Offline",
    value: 210,
    fill: "var(--color-offline)",
  },
  {
    name: "Online",
    value: 142,
    fill: "var(--color-online)",
  },
  {
    name: "Trade",
    value: 100,
    fill: "var(--color-trade)",
  },
];

const chartConfig = {
  offline: {
    label: "Offline",
    color: "#0F123F",
  },
  online: {
    label: "Online",
    color: "#FE981E",
  },
  trade: {
    label: "Trade",
    color: "#F74D65",
  },
} satisfies ChartConfig;

export function ChartPieInteractive() {
  const id = "earnings-pie";
  const [activeSegment, setActiveSegment] = React.useState(
    earningsData[0].name,
  );

  const activeIndex = React.useMemo(
    () => earningsData.findIndex((item) => item.name === activeSegment),
    [activeSegment],
  );

  const renderPieShape = React.useCallback(
    ({ index, outerRadius = 0, ...props }: PieSectorShapeProps) => {
      if (index === activeIndex) {
        return (
          <g>
            <Sector {...props} outerRadius={outerRadius + 8} />
            <Sector
              {...props}
              outerRadius={outerRadius + 20}
              innerRadius={outerRadius + 8}
            />
          </g>
        );
      }

      return <Sector {...props} outerRadius={outerRadius} />;
    },
    [activeIndex],
  );

  const total = earningsData.reduce((sum, item) => sum + item.value, 0);

  return (
    <Card className="flex flex-col w-full">
      <ChartStyle id={id} config={chartConfig} />
      <CardHeader className="flex items-start gap-4">
        <div className="grid gap-1">
          <CardTitle>Earnings</CardTitle>
          <p className="text-sm text-muted-foreground">Revenue distribution</p>
        </div>
        <button
          type="button"
          className="ml-auto inline-flex h-9 w-9 items-center justify-center rounded-xl border border-input text-muted-foreground"
          aria-label="More options"
        >
          <MoreHorizontal className="h-4 w-4" />
        </button>
      </CardHeader>

      <CardContent className="flex flex-col items-center justify-center gap-4 pb-0">
        <ChartContainer
          id={id}
          config={chartConfig}
          className="aspect-square w-full max-w-[320px]"
        >
          <PieChart>
            <Pie
              data={earningsData}
              dataKey="value"
              nameKey="name"
              innerRadius={70}
              outerRadius={100}
              strokeWidth={6}
              paddingAngle={4}
              shape={renderPieShape}
              onMouseEnter={(entry) => setActiveSegment(entry.name as string)}
            >
              <Label
                content={({ viewBox }) => {
                  if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                    return (
                      <text
                        x={viewBox.cx}
                        y={viewBox.cy}
                        textAnchor="middle"
                        dominantBaseline="middle"
                      >
                        <tspan
                          x={viewBox.cx}
                          y={viewBox.cy}
                          className="fill-foreground text-3xl font-bold"
                        >
                          ${total}
                        </tspan>
                        <tspan
                          x={viewBox.cx}
                          y={(viewBox.cy || 0) + 24}
                          className="fill-muted-foreground text-sm"
                        >
                          Total earnings
                        </tspan>
                      </text>
                    );
                  }

                  return null;
                }}
              />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>

      <CardFooter className="flex flex-col gap-3 px-4 pt-0 pb-4 sm:flex-row sm:items-center sm:justify-between">
        {earningsData.map((segment) => (
          <div
            key={segment.name}
            className="flex items-center gap-3 rounded-2xl border border-border bg-muted/50 px-4 py-3 sm:flex-1"
          >
            <span
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: segment.fill }}
            />
            <div className="grid gap-1">
              <span className="text-sm font-medium">{segment.name}</span>
              <span className="text-xs text-muted-foreground">
                ${segment.value.toLocaleString()}
              </span>
            </div>
          </div>
        ))}
      </CardFooter>
    </Card>
  );
}

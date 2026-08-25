import { BarChart } from "@mui/x-charts";
import React from "react";

interface CustomBarchartProps {
  yAxis: {
    dataKey: string;
    scaleType: "band" | "point" | "log" | "pow" | "sqrt" | "time" | "utc" | "linear";
  },
  series: {
    dataKey: string;
    label?: string;
  },
  data: any[];
  chartSetting: Object;
}



export const CustomBarchart = ({ yAxis, series, data, chartSetting }:CustomBarchartProps) => {
  return (
    <BarChart
      dataset={data}
      yAxis={[{ scaleType: yAxis.scaleType, dataKey: yAxis.dataKey }]}
      series={[{ dataKey: series.dataKey, label: series.label }]}
      layout="horizontal"
      grid={{ vertical: true }}
      {...chartSetting}
    />
  );
};

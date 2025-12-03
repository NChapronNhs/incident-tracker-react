import React, { useEffect, useState } from "react";
import { IncidentDataset } from "@/hooks";

export interface IncidentPriorityChartProps {
  datasets?: IncidentDataset[];
}

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Doughnut } from "react-chartjs-2";

ChartJS.register(ArcElement, Tooltip, Legend);

const IncidentStatusChart: React.FC<IncidentPriorityChartProps> = ({
  datasets,
}) => {
  const [chartData, setChartData] = useState<{
    labels: string[];
    datasets: {
      label: string;
      data: number[];
      backgroundColor: string[];
      borderColor: string[];
      borderWidth: number;
    }[];
  } | null>(null);

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
    },
  };

  useEffect(() => {
    if (datasets) {
      const labels = datasets.map((dataset) => dataset.$group.status);

      const data = datasets.map((dataset) => dataset.$count);

      const chartDataset = {
        labels,
        datasets: [
          {
            label: "# of Incidents",
            data,
            backgroundColor: [
              "rgba(255, 99, 132, 0.2)",
              "rgba(54, 162, 235, 0.2)",
              "rgba(255, 206, 86, 0.2)",
              "rgba(75, 192, 192, 0.2)",
              "rgba(153, 102, 255, 0.2)",
              "rgba(255, 159, 64, 0.2)",
            ],
            borderColor: [
              "rgba(255, 99, 132, 1)",
              "rgba(54, 162, 235, 1)",
              "rgba(255, 206, 86, 1)",
              "rgba(75, 192, 192, 1)",
              "rgba(153, 102, 255, 1)",
              "rgba(255, 159, 64, 1)",
            ],
            borderWidth: 1,
          },
        ],
      };

      // Update the chart data state
      setChartData(chartDataset);
    }
  }, [datasets]);
  return <>{chartData && <Doughnut options={options} data={chartData} />}</>;
};
export default IncidentStatusChart;

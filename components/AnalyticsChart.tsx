"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from "chart.js";

import { Bar } from "react-chartjs-2";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface Props {
  pending: number;
  progress: number;
  completed: number;
}

export default function AnalyticsChart({
  pending,
  progress,
  completed,
}: Props) {
  const data = {
    labels: ["Pending", "In Progress", "Completed"],
    datasets: [
      {
        label: "Repairs",
        data: [pending, progress, completed],
        backgroundColor: [
          "#facc15",
          "#fb923c",
          "#22c55e",
        ],
        borderRadius: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
    },
  };

  return (
    <div className="bg-slate-900 rounded-2xl p-6 shadow-xl mt-8">
      <h2 className="text-2xl font-bold text-white mb-6">
        📊 Repair Analytics
      </h2>

      <Bar data={data} options={options} />
    </div>
  );
}
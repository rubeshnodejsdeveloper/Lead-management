import {
  Pie
} from "react-chartjs-2";

import {
  Chart,
  ArcElement,
  Tooltip,
  Legend
} from "chart.js";

Chart.register(
  ArcElement,
  Tooltip,
  Legend
);

interface Props {
  newCount: number;
  contacted: number;
  qualified: number;
  won: number;
  lost: number;
}

function StatusChart({
  newCount,
  contacted,
  qualified,
  won,
  lost
}: Props) {

  const data = {
    labels: [
      "New",
      "Contacted",
      "Qualified",
      "Won",
      "Lost"
    ],

    datasets: [
      {
        data: [
          newCount,
          contacted,
          qualified,
          won,
          lost
        ],

        backgroundColor: [
          "#F39C12", // New
          "#3498DB", // Contacted
          "#9B59B6", // Qualified
          "#27AE60", // Won
          "#E74C3C"  // Lost
        ],

        borderColor: [
          "#FFFFFF",
          "#FFFFFF",
          "#FFFFFF",
          "#FFFFFF",
          "#FFFFFF"
        ],

        borderWidth: 3,

        hoverOffset: 18
      }
    ]
  };

  const options = {
    responsive: true,

    maintainAspectRatio: false,

    plugins: {

      legend: {
        position: "bottom" as const,

        labels: {
          padding: 20,

          font: {
            size: 14,
            weight: 600
          },

          usePointStyle: true,

          pointStyle: "circle"
        }
      },

      tooltip: {
        backgroundColor: "#2c3e50",

        titleFont: {
          size: 14
        },

        bodyFont: {
          size: 13
        },

        padding: 12
      }
    },

    animation: {
      animateRotate: true,
      animateScale: true
    }
  };

  return (
    <div
      style={{
        width: "100%",
        maxWidth: "550px",
        height: "380px",
        margin: "0 auto"
      }}
    >
      <Pie
        data={data}
        options={options}
      />
    </div>
  );
}

export default StatusChart;
import { useEffect, useRef } from "react";
import Chart from "chart.js/auto";

const DynamicDoughnutChartExample = ({ dataPointNames, dataPointCounts }) => {
  const chartRef = useRef();
  const chartObjRef = useRef();

  const createDoughnutChart = (el) => {
    const total = dataPointCounts.reduce((a, b) => a + b, 0);

    const data = {
      labels: dataPointNames,
      datasets: [
        {
          label: "Total selections",
          data: dataPointCounts,
          hoverOffset: 4,
        },
      ],
    };
    const config = {
      type: "doughnut",
      data,
      options: {
        responsive: true,
        cutout: "60%", // Creates a donut look, making labels more visible
        plugins: {
          tooltip: {
            callbacks: {
              label: function (context) {
                const value = context.parsed;
                const percentage = ((value / total) * 100).toFixed(1);
                return `${context.label}: ${value} (${percentage}%)`;
              },
            },
          },
          afterDraw: (chart) => {
            const ctx = chart.ctx;
            const chartArea = chart.chartArea;
            const dataset = chart.data.datasets[0];

            chart.getDatasetMeta(0).data.forEach((datapoint, index) => {
              const { x, y } = datapoint.tooltipPosition();
              const value = dataset.data[index];
              const percentage = ((value / total) * 100).toFixed(1);

              ctx.save();
              ctx.textAlign = "center";
              ctx.textBaseline = "middle";
              ctx.font = "bold 14px Arial";
              ctx.fillStyle = "white";
              ctx.fillText(`${percentage}%`, x, y);
              ctx.restore();
            });
          },
        },
      },
    };

    chartObjRef.current = new Chart(el, config);
  };

  useEffect(() => {
    const el = chartRef.current;
    if (chartObjRef.current) chartObjRef.current.destroy();
    createDoughnutChart(el);

    return () => chartObjRef.current.destroy();
  }, [dataPointNames, dataPointCounts]);

  return <canvas ref={chartRef}></canvas>;
};

export default DynamicDoughnutChartExample;

import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip
} from "chart.js";
import React from "react";

import { Line } from "react-chartjs-2";

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip
);

const HourlyChart = ({ forecast }) => {

    const labels = forecast.list.map(item =>
        item.dt_txt.slice(11,16)
    );

    const temps = forecast.list.map(item =>
        item.main.temp
    );

    const data = {
        labels,
        datasets: [
            {
                data: temps,
                borderColor: "#ff9b28",
                backgroundColor: "rgba(255,155,40,.2)",
                fill: true,
                tension: 0.4,
                pointRadius: 0
            }
        ]
    };
    const options = {
    responsive: true,

    plugins: {
        legend: {
            display: false
        }
    },

    scales: {
        x: {
            grid: {
                display: false
            }
        },

        y: {
            grid: {
                color: "#eee"
            }
        }
    },

    elements: {
        line: {
            borderWidth: 3
        }
    }
};

    return (
        <Line data={data} options={options} />
    );
};

export default HourlyChart;
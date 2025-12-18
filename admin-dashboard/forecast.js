const salesData = {
    "T-shirts": [20, 25, 30, 28, 35, 40, 42],
    "Jeans": [50, 55, 53, 60, 65, 70, 75],
    "Formal Shirts": [15, 20, 22, 25, 30, 32, 35],
    "Sarees": [10, 12, 14, 18, 22, 24, 28]
};

function forecastDemand() {
    let product = document.getElementById("productSelect").value;
    let history = salesData[product];

    let forecast = movingAverage(history, 3);  // Forecast using a 3-period moving average
    updateChart(product, history, forecast);
}

function movingAverage(data, period) {
    let forecast = [];
    for (let i = 0; i < data.length; i++) {
        if (i < period - 1) {
            forecast.push(null); // Not enough data for initial predictions
        } else {
            let sum = 0;
            for (let j = 0; j < period; j++) {
                sum += data[i - j];
            }
            forecast.push(sum / period);
        }
    }
    return forecast;
}

function updateChart(product, history, forecast) {
    let ctx = document.getElementById("forecastChart").getContext("2d");

    new Chart(ctx, {
        type: "line",
        data: {
            labels: ["Week 1", "Week 2", "Week 3", "Week 4", "Week 5", "Week 6", "Week 7"],
            datasets: [
                {
                    label: "Actual Sales",
                    data: history,
                    borderColor: "blue",
                    fill: false
                },
                {
                    label: "Forecasted Demand",
                    data: forecast,
                    borderColor: "red",
                    borderDash: [5, 5],
                    fill: false
                }
            ]
        }
    });
}
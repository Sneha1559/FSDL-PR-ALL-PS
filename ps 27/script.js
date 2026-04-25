// Weekly Data
const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

// Temperature Data
const tempData = [30, 32, 31, 29, 33, 35, 34];

// Rainfall Data
const rainData = [5, 10, 3, 8, 2, 0, 4];

// Weather Condition Count
const weatherData = [3, 2, 2]; // Sunny, Rainy, Cloudy

// 🌡️ LINE CHART (Temperature)
new Chart(document.getElementById("lineChart"), {
    type: "line",
    data: {
        labels: days,
        datasets: [{
            label: "Temperature",
            data: tempData,
            borderColor: "blue",
            fill: false
        }]
    }
});
// 🌧️ BAR CHART (Rainfall)
new Chart(document.getElementById("barChart"), {
    type: "bar",
    data: {
        labels: days,
        datasets: [{
            label: "Rainfall",
            data: rainData,
            backgroundColor: "green"
        }]
    }
});
// ☁️ PIE CHART (Weather Types)
new Chart(document.getElementById("pieChart"), {
    type: "pie",
    data: {
        labels: ["Sunny", "Rainy", "Cloudy"],
        datasets: [{
            data: weatherData,
            backgroundColor: ["orange", "blue", "gray"]
        }]
    }
});
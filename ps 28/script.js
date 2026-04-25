// BAR CHART (Marks)
new Chart(document.getElementById("marksChart"), {
    type: "bar",
    data: {
        labels: ["Math", "Science", "English", "CS", "History"],
        datasets: [{
            label: "Marks",
            data: [85, 78, 90, 88, 70],
            backgroundColor: ["red", "blue", "green", "orange", "purple"]
        }]
    }
});


// PIE CHART (Attendance)
new Chart(document.getElementById("attendanceChart"), {
    type: "pie",
    data: {
        labels: ["Present", "Absent", "Leave"],
        datasets: [{
            data: [80, 10, 10],
            backgroundColor: ["green", "red", "yellow"]
        }]
    }
});


// LINE CHART (Progress)
new Chart(document.getElementById("progressChart"), {
    type: "line",
    data: {
        labels: ["Jan", "Feb", "Mar", "Apr", "May"],
        datasets: [{
            label: "Progress",
            data: [60, 65, 70, 80, 85],
            borderColor: "blue",
            fill: false
        }]
    }
});
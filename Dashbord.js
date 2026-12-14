
JavaScript

// Dashboard Statistics

function updateDashboard() {
    const students = JSON.parse(
        localStorage.getItem("students")
    ) || [];

    const teachers = JSON.parse(
        localStorage.getItem("teachers")
    ) || [];

    const fees = students.length * 600;

    document.getElementById("totalStudents").textContent =
        students.length;

    document.getElementById("totalTeachers").textContent =
        teachers.length;

    document.getElementById("totalFees").textContent =
        fees + " ETB";
}

document.addEventListener("DOMContentLoaded", updateDashboard);

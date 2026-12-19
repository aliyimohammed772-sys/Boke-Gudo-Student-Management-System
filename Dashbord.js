


async function updateDashboard() {
    try {
        // Get students from Firebase
        const studentSnapshot = await db
            .collection("students").get();

        // Get teachers from Firebase
        const teacherSnapshot = await db
            .collection("teachers").get();

        // Display statistics
        document.getElementById("totalStudents")
            .textContent = studentSnapshot.size;

        document.getElementById("totalTeachers")
            .textContent = teacherSnapshot.size;

        // Display estimated registration fees
        const totalFees = studentSnapshot.size * 600;

        document.getElementById("totalFees")
            .textContent = totalFees.toLocaleString() + " ETB";

    } catch (error) {
        console.error("Dashboard Error:", error);
        document.getElementById("totalStudents")
            .textContent = "Error";
        document.getElementById("totalTeachers")
            .textContent = "Error";
    }
}

document.addEventListener("DOMContentLoaded", function() {
    updateDashboard();
});


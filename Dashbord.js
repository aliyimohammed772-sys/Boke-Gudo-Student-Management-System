


async function updateDashboard() {
    try {
        
        const studentSnapshot = await db
            .collection("students").get();

        
        const teacherSnapshot = await db
            .collection("teachers").get();

        
        document.getElementById("totalStudents")
            .textContent = studentSnapshot.size;

        document.getElementById("totalTeachers")
            .textContent = teacherSnapshot.size;

        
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


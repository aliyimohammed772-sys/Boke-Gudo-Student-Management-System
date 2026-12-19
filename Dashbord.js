

// Boke Gudo Admin Dashboard

const auth = firebase.auth();
const db = window.db;

const totalStudents = document.getElementById("totalStudents");
const totalTeachers = document.getElementById("totalTeachers");
const totalFees = document.getElementById("totalFees");
const logoutBtn = document.getElementById("logoutBtn");

// Check administrator authentication
auth.onAuthStateChanged(async function(user) {

    if (!user) {
        window.location.replace("admin-login.html");
        return;
    }

    console.log("Administrator authenticated:", user.uid);

    await updateDashboard();
});

// Load dashboard information
async function updateDashboard() {

    try {
        totalStudents.textContent = "Loading...";
        totalTeachers.textContent = "Loading...";

        const studentSnapshot =
            await db.collection("students").get();

        const teacherSnapshot =
            await db.collection("teachers").get();

        totalStudents.textContent = studentSnapshot.size;
        totalTeachers.textContent = teacherSnapshot.size;

        // Fees are not yet connected to Firebase.
        totalFees.textContent = "Not connected";

    } catch (error) {

        console.error("Dashboard error:", error);

        totalStudents.textContent = "Error";
        totalTeachers.textContent = "Error";
        totalFees.textContent = "Error";
    }
}

// Administrator logout
if (logoutBtn) {

    logoutBtn.addEventListener("click", async function() {

        try {
            await auth.signOut();
            window.location.replace("admin-login.html");

        } catch (error) {
            console.error("Logout error:", error);
            alert("Unable to log out. Please try again.");
        }
    });
}



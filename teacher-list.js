

const auth = firebase.auth();
const db = firebase.firestore();

const table = document.getElementById("teacherTable");
const searchInput = document.getElementById("searchTeacher");

let teachers = [];

auth.onAuthStateChanged(function(user) {

    if (!user) {
        window.location.href = "admin-login.html";
        return;
    }

    loadTeachers();
});

async function loadTeachers() {
    try {
        table.innerHTML = "<tr><td colspan='6'>Loading teachers...</td></tr>";

        const snapshot = await db.collection("teachers").get();

        teachers = [];

        snapshot.forEach(doc => {
            teachers.push({
                ...doc.data(),
                documentId: doc.id
            });
        });

        displayTeachers();

    } catch (error) {
        console.error(error);
        table.innerHTML =
            "<tr><td colspan='6'>Error: " +
            error.message + "</td></tr>";
    }
}

function displayTeachers(data = teachers) {

    table.innerHTML = "";

    if (data.length === 0) {
        table.innerHTML =
            "<tr><td colspan='6'>No teachers found.</td></tr>";
        return;
    }

    data.forEach(teacher => {

        const row = document.createElement("tr");

        [
            teacher.teacherId,
            teacher.name,
            teacher.gender,
            teacher.subject,
            teacher.phone
        ].forEach(value => {

            const cell = document.createElement("td");
            cell.textContent = value || "";
            row.appendChild(cell);

        });

        const action = document.createElement("td");

        const button = document.createElement("button");
        button.textContent = "Delete";

        button.onclick = async function() {

            if (confirm("Are you sure you want to delete this teacher?")) {

                try {
                    await db.collection("teachers")
                        .doc(teacher.documentId)
                        .delete();

                    alert("Teacher deleted successfully!");

                    loadTeachers();

                } catch (error) {
                    alert("Delete failed: " + error.message);
                }
            }
        };

        action.appendChild(button);
        row.appendChild(action);
        table.appendChild(row);

    });
}

searchInput.addEventListener("input", function() {

    const search = this.value.toLowerCase();

    const filtered = teachers.filter(teacher =>

        (teacher.name || "").toLowerCase().includes(search) ||
        (teacher.teacherId || "").toLowerCase().includes(search)

    );

    displayTeachers(filtered);
});


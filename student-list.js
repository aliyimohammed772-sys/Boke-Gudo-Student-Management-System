JavaScript

let students = JSON.parse(localStorage.getItem("students") || "[]");

function displayStudents(data = students) {
    const table = document.getElementById("studentTable");
    table.innerHTML = "";

    if (data.length === 0) {
        table.innerHTML = "<tr><td colspan='7'>No students registered yet.</td></tr>";
        return;
    }

    data.forEach(student => {
        const row = document.createElement("tr");

        [
            student.id,
            student.name,
            student.gender,
            student.grade,
            student.phone,
            student.date
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value || "";
            row.appendChild(cell);
        });

        const action = document.createElement("td");
        const button = document.createElement("button");
        button.textContent = "Delete";

        button.onclick = function() {
            if (confirm("Delete this student?")) {
                students = students.filter(s => s.id !== student.id);
                localStorage.setItem("students", JSON.stringify(students));
                displayStudents();
            }
        };

        action.appendChild(button);
        row.appendChild(action);
        table.appendChild(row);
    });
}

document.getElementById("searchStudent").addEventListener("input", function() {
    const search = this.value.toLowerCase();

    const filtered = students.filter(student =>
        String(student.name).toLowerCase().includes(search) ||
        String(student.id).toLowerCase().includes(search)
    );

    displayStudents(filtered);
});

displayStudents();


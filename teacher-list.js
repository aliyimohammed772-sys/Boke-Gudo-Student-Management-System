
JavaScript

let teachers = JSON.parse(
    localStorage.getItem("teachers")
) || [];

function displayTeachers(data = teachers) {
    const table = document.getElementById("teacherTable");

    table.innerHTML = "";

    data.forEach(teacher => {
        const row = document.createElement("tr");

        [
            teacher.id,
            teacher.name,
            teacher.gender,
            teacher.subject,
            teacher.phone
        ].forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        const action = document.createElement("td");
        const button = document.createElement("button");

        button.textContent = "Delete";

        button.onclick = function() {
            if (confirm("Delete this teacher?")) {
                teachers = teachers.filter(
                    t => t.id !== teacher.id
                );

                localStorage.setItem(
                    "teachers",
                    JSON.stringify(teachers)
                );

                displayTeachers();
            }
        };

        action.appendChild(button);
        row.appendChild(action);
        table.appendChild(row);
    });
}

document.getElementById("searchTeacher")
.addEventListener("input", function() {
    const search = this.value.toLowerCase();

    const filtered = teachers.filter(teacher =>
        teacher.name.toLowerCase().includes(search) ||
        teacher.id.toLowerCase().includes(search)
    );

    displayTeachers(filtered);
});

displayTeachers();

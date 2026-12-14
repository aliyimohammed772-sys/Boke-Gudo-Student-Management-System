JavaScript

const teacherForm = document.getElementById("teacherForm");

if (teacherForm) {
    teacherForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const teacher = {
            id: document.getElementById("teacherId").value,
            name: document.getElementById("teacherName").value,
            gender: document.getElementById("teacherGender").value,
            subject: document.getElementById("subject").value,
            phone: document.getElementById("teacherPhone").value
        };

        let teachers = JSON.parse(
            localStorage.getItem("teachers")
        ) || [];

        if (teachers.some(t => t.id === teacher.id)) {
            document.getElementById("teacherMessage").textContent =
                "Teacher ID already exists!";
            return;
        }

        teachers.push(teacher);

        localStorage.setItem(
            "teachers",
            JSON.stringify(teachers)
        );

        document.getElementById("teacherMessage").textContent =
            "Teacher registered successfully!";

        teacherForm.reset();
    });
}


JavaScript

const studentForm = document.getElementById("studentForm");
const message = document.getElementById("message");

studentForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const student = {
        id: document.getElementById("studentId").value.trim(),
        name: document.getElementById("fullName").value.trim(),
        gender: document.getElementById("gender").value,
        grade: document.getElementById("grade").value,
        phone: document.getElementById("phone").value.trim(),
        date: document.getElementById("regDate").value
    };

    try {
        let students = JSON.parse(
            localStorage.getItem("students") || "[]"
        );

        if (!Array.isArray(students)) {
            students = [];
        }

        if (students.some(s => String(s.id).trim() === student.id)) {
            message.textContent = "Student ID already exists!";
            message.style.color = "red";
            return;
        }

        students.push(student);

        localStorage.setItem("students", JSON.stringify(students));

        message.textContent = "Student registered successfully!";
        message.style.color = "green";

        studentForm.reset();

    } catch (error) {
        message.textContent = "Registration failed. Please try again.";
        message.style.color = "red";
        console.error(error);
    }
});


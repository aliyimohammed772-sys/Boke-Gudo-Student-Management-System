JavaScript
const studentForm = document.getElementById("studentForm");
const message = document.getElementById("message");

studentForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const student = {
        id: document.getElementById("studentId").value.trim(),
        name: document.getElementById("fullName").value.trim(),
        email: document.getElementById("email").value.trim(),
        className: document.getElementById("className").value.trim(),
        createdAt: firebase.firestore.FieldValue.serverTimestamp()
    };

    try {
        await db.collection("students").add(student);

        message.textContent = "Student registered successfully!";
        message.style.color = "green";

        studentForm.reset();

    } catch (error) {
        console.error("Firebase Error:", error);
        message.textContent = "Registration failed: " + error.message;
        message.style.color = "red";
    }
});


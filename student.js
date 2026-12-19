

const studentForm = document.getElementById("studentForm");
const message = document.getElementById("message");

studentForm.addEventListener("submit", async function (event) {
    event.preventDefault();

    const submitButton = studentForm.querySelector(
        'button[type="submit"]'
    );

    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const grade = document.getElementById("grade").value.trim();
    const phone = document.getElementById("phone").value.trim();

    if (!fullName || !email || !grade || !phone) {
        message.textContent = "Please complete all fields.";
        return;
    }

    try {
        submitButton.disabled = true;
        message.textContent = "Registering student...";

        if (!window.db) {
            throw new Error("Firebase database is not connected.");
        }

        const studentData = {
            fullName: fullName,
            email: email,
            grade: grade,
            phone: phone,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        const result = await window.db
            .collection("students")
            .add(studentData);

        message.textContent =
            "Student registered successfully! ID: " + result.id;

        studentForm.reset();

    } catch (error) {
        console.error("Registration error:", error);
        message.textContent = "Registration failed: " + error.message;

    } finally {
        submitButton.disabled = false;
    }
});



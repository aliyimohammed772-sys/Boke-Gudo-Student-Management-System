

const studentForm = document.getElementById("studentForm");
const message = document.getElementById("message");

studentForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const submitButton = studentForm.querySelector(
        'button[type="submit"]'
    );

    const studentId = document.getElementById("studentId").value.trim();
    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const gender = document.getElementById("gender").value;
    const grade = document.getElementById("grade").value;
    const phone = document.getElementById("phone").value.trim();
    const regDate = document.getElementById("regDate").value;

    if (!studentId || !name || !email || !gender ||
        !grade || !phone || !regDate) {

        message.textContent = "Please complete all fields.";
        return;
    }

    try {

        submitButton.disabled = true;
        message.textContent = "Registering student...";

        if (!window.db) {
            throw new Error("Firebase database is not connected.");
        }

        if (!firebase.auth().currentUser) {
            throw new Error("Please log in as administrator first.");
        }

        const studentData = {
            studentId: studentId,
            name: name,
            email: email,
            gender: gender,
            grade: grade,
            phone: phone,
            registrationDate: regDate,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        await window.db
            .collection("students")
            .doc(studentId)
            .set(studentData);

        message.textContent =
            "Student registered successfully!";

        studentForm.reset();

    } catch (error) {

        console.error("Registration error:", error);

        message.textContent =
            "Registration failed: " + error.message;

    } finally {

        submitButton.disabled = false;

    }

});




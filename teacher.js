

const teacherForm = document.getElementById("teacherForm");
const teacherMessage = document.getElementById("teacherMessage");

teacherForm.addEventListener("submit", async function(event) {

    event.preventDefault();

    const submitButton = teacherForm.querySelector(
        'button[type="submit"]'
    );

    const teacherId = document.getElementById("teacherId").value.trim();
    const name = document.getElementById("teacherName").value.trim();
    const gender = document.getElementById("teacherGender").value;
    const subject = document.getElementById("subject").value.trim();
    const phone = document.getElementById("teacherPhone").value.trim();

    if (!teacherId || !name || !gender || !subject || !phone) {
        teacherMessage.textContent = "Please complete all fields.";
        return;
    }

    try {

        submitButton.disabled = true;
        teacherMessage.textContent = "Registering teacher...";

        if (!window.db) {
            throw new Error("Firebase database is not connected.");
        }

        if (!firebase.auth().currentUser) {
            throw new Error("Please log in as administrator first.");
        }

        const teacherData = {
            teacherId: teacherId,
            name: name,
            gender: gender,
            subject: subject,
            phone: phone,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        const teacherRef = window.db
            .collection("teachers")
            .doc(teacherId);

        const existingTeacher = await teacherRef.get();

        if (existingTeacher.exists) {
            teacherMessage.textContent = "Teacher ID already exists!";
            return;
        }

        await teacherRef.set(teacherData);

        teacherMessage.textContent =
            "Teacher registered successfully!";

        teacherForm.reset();

    } catch (error) {

        console.error("Teacher registration error:", error);

        teacherMessage.textContent =
            "Registration failed: " + error.message;

    } finally {

        submitButton.disabled = false;

    }

});


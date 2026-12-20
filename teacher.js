

const teacherForm = document.getElementById("teacherForm");
const teacherMessage = document.getElementById("teacherMessage");

const auth = firebase.auth();
const db = window.db;

let currentUser = null;

// Wait until Firebase checks the login session
auth.onAuthStateChanged(function(user) {
    currentUser = user;

    if (!user) {
        showMessage("Please log in as administrator first.", "red");
    } else {
        showMessage("Administrator connected. Ready to register.", "green");
    }
});

function showMessage(message, color) {
    teacherMessage.textContent = message;
    teacherMessage.style.color = color;
    teacherMessage.style.fontWeight = "bold";
    teacherMessage.style.marginTop = "15px";
}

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
        showMessage("Please complete all fields.", "red");
        return;
    }

    if (!db) {
        showMessage("Firebase database is not connected.", "red");
        return;
    }

    if (!currentUser) {
        showMessage("Please wait for login verification or log in again.", "red");
        return;
    }

    try {
        submitButton.disabled = true;
        showMessage("Registering teacher...", "blue");

        const teacherRef = db.collection("teachers").doc(teacherId);

        const existingTeacher = await teacherRef.get();

        if (existingTeacher.exists) {
            showMessage("This Teacher ID already exists!", "red");
            return;
        }

        const teacherData = {
            teacherId: teacherId,
            name: name,
            gender: gender,
            subject: subject,
            phone: phone,
            createdAt: firebase.firestore.FieldValue.serverTimestamp()
        };

        await teacherRef.set(teacherData);

        showMessage("Teacher registered successfully!", "green");

        teacherForm.reset();

    } catch (error) {
        console.error("Teacher registration error:", error);

        showMessage("Registration failed: " + error.message, "red");

    } finally {
        submitButton.disabled = false;
    }
});



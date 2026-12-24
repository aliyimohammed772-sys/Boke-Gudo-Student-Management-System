

// ========================================
// BOKE GUDO - STUDENT RESULTS MANAGEMENT
// FIREBASE FIRESTORE VERSION
// ========================================

const db = firebase.firestore();

const resultForm = document.getElementById("resultForm");
const resultMessage = document.getElementById("resultMessage");
const resultRecords = document.getElementById("resultRecords");

const saveButton = document.getElementById("saveResultBtn");

// Calculate student grade
function getGrade(score) {
    if (score >= 90) return "A+";
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    return "F";
}

// Display message
function showMessage(message, success = false) {
    resultMessage.textContent = message;
    resultMessage.style.color = success ? "#16845b" : "#d13d3d";
}

// Load results from Firestore
async function displayResults() {

    if (!resultRecords) return;

    resultRecords.innerHTML =
        "<tr><td colspan='5'>Loading results...</td></tr>";

    try {

        const snapshot = await db.collection("results")
            .get();

        resultRecords.innerHTML = "";

        if (snapshot.empty) {
            resultRecords.innerHTML =
                "<tr><td colspan='5'>No results recorded yet.</td></tr>";
            return;
        }

        snapshot.forEach(doc => {

            const result = doc.data();

            const row = document.createElement("tr");

            const values = [
                result.studentId || "",
                result.subject || "",
                result.exam || "",
                result.score ?? "",
                result.grade || ""
            ];

            values.forEach(value => {

                const cell = document.createElement("td");

                cell.textContent = value;

                row.appendChild(cell);

            });

            resultRecords.appendChild(row);

        });

    } catch (error) {

        console.error("Loading results error:", error);

        resultRecords.innerHTML =
            "<tr><td colspan='5'>Unable to load results.</td></tr>";

    }
}


// Save student examination result
if (resultForm) {

    resultForm.addEventListener("submit", async function(event) {

        event.preventDefault();

        const studentId = document.getElementById(
            "resultStudentId"
        ).value.trim();

        const subject = document.getElementById(
            "resultSubject"
        ).value.trim();

        const exam = document.getElementById(
            "examType"
        ).value;

        const score = Number(document.getElementById(
            "resultScore"
        ).value);

        if (!studentId || !subject || !exam) {
            showMessage("Please complete all fields.");
            return;
        }

        if (!Number.isFinite(score) || score < 0 || score > 100) {
            showMessage("Enter marks between 0 and 100.");
            return;
        }

        saveButton.disabled = true;
        saveButton.textContent = "Saving...";

        try {

            // Find student in Firestore
            const studentSnapshot = await db.collection("students")
                .where("studentId", "==", studentId)
                .limit(1)
                .get();

            if (studentSnapshot.empty) {

                showMessage(
                    "Student ID not found. Register the student first."
                );

                return;
            }

            const student = studentSnapshot.docs[0].data();

            // Prepare result
            const newResult = {

                studentId: studentId,

                studentName: student.name || "",

                subject: subject,

                exam: exam,

                score: score,

                grade: getGrade(score),

                createdAt: firebase.firestore.FieldValue.serverTimestamp()

            };

            // Save result in Firestore
            await db.collection("results").add(newResult);

            showMessage("Student result saved successfully!", true);

            resultForm.reset();

            await displayResults();

        } catch (error) {

            console.error("Saving result error:", error);

            showMessage(
                "Could not save result: " + error.message
            );

        } finally {

            saveButton.disabled = false;
            saveButton.textContent = "Save Student Result";

        }

    });

}


// Load existing records
displayResults();



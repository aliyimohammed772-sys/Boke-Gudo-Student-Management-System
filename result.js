JavaScript

// Boke Gudo Student Results Management

const resultForm = document.getElementById("resultForm");
const resultMessage = document.getElementById("resultMessage");
const resultRecords = document.getElementById("resultRecords");

// Load saved results
let results = JSON.parse(
    localStorage.getItem("results") || "[]"
);

// Calculate grade
function getGrade(score) {
    if (score >= 90) return "A+";
    if (score >= 80) return "A";
    if (score >= 70) return "B";
    if (score >= 60) return "C";
    if (score >= 50) return "D";
    return "F";
}

// Display results
function displayResults() {
    if (!resultRecords) return;

    resultRecords.innerHTML = "";

    results.forEach(result => {
        const row = document.createElement("tr");

        const values = [
            result.studentId,
            result.subject,
            result.exam,
            result.score,
            result.grade
        ];

        values.forEach(value => {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        resultRecords.appendChild(row);
    });
}

// Save new result
if (resultForm) {
    resultForm.addEventListener("submit", function(event) {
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

        const students = JSON.parse(
            localStorage.getItem("students") || "[]"
        );

        const student = students.find(
            s => String(s.id).toLowerCase() ===
                 studentId.toLowerCase()
        );

        if (!student) {
            resultMessage.textContent =
                "Student ID not found. Register student first!";
            return;
        }

        if (!Number.isFinite(score) ||
            score < 0 || score > 100) {
            resultMessage.textContent =
                "Enter a score between 0 and 100.";
            return;
        }

        const newResult = {
            studentId: student.id,
            studentName: student.name,
            subject: subject,
            exam: exam,
            score: score,
            grade: getGrade(score)
        };

        results.push(newResult);

        localStorage.setItem(
            "results",
            JSON.stringify(results)
        );

        resultMessage.textContent =
            "Result saved successfully!";

        resultForm.reset();

        displayResults();
    });
}

// Show saved records
displayResults();



JavaScript

const resultForm = document.getElementById("resultForm");

if (resultForm) {JavaScript

const resultForm = document.getElementById("resultForm");

if (resultForm) {
    resultForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const studentId = document.getElementById(
            "resultStudentId"
        ).value.trim();

        const students = JSON.parse(
            localStorage.getItem("students")
        ) || [];

        const student = students.find(
            s => s.id === studentId
        );

        const message = document.getElementById("resultMessage");

        if (!student) {
            message.textContent = "Student ID not found!";
            return;
        }

        const score = Number(
            document.getElementById("resultScore").value
        );

        if (!Number.isFinite(score) || score < 0 || score > 100) {
            message.textContent = "Enter a score from 0 to 100.";
            return;
        }

        const result = {
            studentId: student.id,
            studentName: student.name,
            subject: document.getElementById("resultSubject").value,
            exam: document.getElementById("examType").value,
            score: score
        };

        let results = JSON.parse(
            localStorage.getItem("results")
        ) || [];

        results.push(result);

        localStorage.setItem(
            "results",
            JSON.stringify(results)
        );

        message.textContent = "Result saved successfully!";

        resultForm.reset();
    });
}


    const records = document.getElementById("resultRecords");

    let results = JSON.parse(
        localStorage.getItem("schoolResults") || "[]"
    );

    function getGrade(mark) {
        if (mark >= 90) return "A+";
        if (mark >= 80) return "A";
        if (mark >= 70) return "B";
        if (mark >= 60) return "C";
        if (mark >= 50) return "D";
        return "F";
    }

    function displayResults() {
        records.innerHTML = "";

        results.forEach(result => {
            const row = document.createElement("tr");

            [
                result.studentId,
                result.subject,
                result.exam,
                result.marks,
                result.grade
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value;
                row.appendChild(cell);
            });

            records.appendChild(row);
        });
    }

    resultForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const studentId = document.getElementById("resultStudentId").value.trim();
        const subject = document.getElementById("subject").value.trim();
        const exam = document.getElementById("examType").value;
        const marks = Number(document.getElementById("marks").value);

        const students = JSON.parse(
            localStorage.getItem("students") || "[]"
        );

        const student = students.find(
            s => s.id.toLowerCase() === studentId.toLowerCase()
        );

        if (!student) {
            alert("Student not found. Register the student first.");
            return;
        }

        if (!Number.isFinite(marks) || marks < 0 || marks > 100) {
            alert("Enter marks between 0 and 100.");
            return;
        }

        results.push({
            studentId,
            subject,
            exam,
            marks,
            grade: getGrade(marks)
        });

        localStorage.setItem(
            "schoolResults",
            JSON.stringify(results)
        );

        alert("Examination result saved successfully!");

        resultForm.reset();
        displayResults();
    });

    displayResults();
}


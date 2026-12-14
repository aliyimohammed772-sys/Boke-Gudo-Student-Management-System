JavaScript

const paymentForm = document.getElementById("paymentForm");

if (paymentForm) {

    const records = document.getElementById("paymentRecords");

    let payments = JSON.parse(
        localStorage.getItem("schoolPayments") || "[]"
    );

    function displayPayments() {
        records.innerHTML = "";

        payments.forEach(payment => {
            const row = document.createElement("tr");

            row.innerHTML = `
                <td>${payment.studentId}</td>
                <td>${payment.paid} ETB</td>
                <td>${payment.balance} ETB</td>
                <td>${payment.status}</td>
            `;

            records.appendChild(row);
        });
    }

    paymentForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const studentId = document
            .getElementById("feeStudentId")
            .value.trim();

        const amount = Number(
            document.getElementById("amountPaid").value
        );

        const method = document.getElementById("paymentMethod").value;

        if (!studentId || !Number.isFinite(amount) ||
            amount <= 0 || amount > 600) {
            alert("Enter a valid student ID and payment amount.");
            return;
        }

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

        let payment = payments.find(
            p => p.studentId.toLowerCase() === studentId.toLowerCase()
        );

        if (!payment) {
            payment = {
                studentId: student.id,
                paid: 0,
                balance: 600,
                status: "Unpaid",
                history: []
            };

            payments.push(payment);
        }

        if (amount > payment.balance) {
            alert("Payment exceeds the remaining balance.");
            return;
        }

        payment.paid += amount;
        payment.balance = 600 - payment.paid;

        payment.status =
            payment.balance === 0 ? "Paid" : "Partially Paid";

        payment.history.push({
            amount: amount,
            method: method,
            date: new Date().toLocaleString()
        });

        localStorage.setItem(
            "schoolPayments",
            JSON.stringify(payments)
        );

        alert("Payment recorded successfully!");

        paymentForm.reset();
        displayPayments();
    });

    displayPayments();
}


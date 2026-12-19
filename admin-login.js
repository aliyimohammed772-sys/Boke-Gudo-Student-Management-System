JavaScript

const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
        await firebase.auth().signInWithEmailAndPassword(
            email,
            password
        );

        message.textContent = "Login successful!";
        message.style.color = "green";

        window.location.href = "index.html";

    } catch (error) {
        console.error("Login Error:", error);

        message.textContent = "Login failed. Check your email and password.";
        message.style.color = "red";
    }
});





const loginForm = document.getElementById("loginForm");
const message = document.getElementById("message");

loginForm.addEventListener("submit", async function(event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value;

    try {
        message.textContent = "Signing in...";

        await firebase.auth().setPersistence(
            firebase.auth.Auth.Persistence.LOCAL
        );

        await firebase.auth().signInWithEmailAndPassword(
            email,
            password
        );

        message.textContent = "Login successful!";
        message.style.color = "green";

        window.location.replace("index.html");

    } catch (error) {
        console.error("Login Error:", error);

        message.textContent = error.message;
        message.style.color = "red";
    }
});


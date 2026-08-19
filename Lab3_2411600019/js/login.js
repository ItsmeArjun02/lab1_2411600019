const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", function () {

    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const rememberMe = document.getElementById("rememberMe").checked;
    const feedback = document.getElementById("loginFeedback");

    // Check if fields are empty
    if (username === "" || password === "") {
        feedback.innerHTML =
            '<div class="alert alert-warning">Please enter your username and password.</div>';
        return;
    }

    // Check login credentials
if (username === "admin" && password === "password123") {

        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("username", username);

        if (rememberMe) {
            localStorage.setItem("rememberedUsername", username);
        } else {
            localStorage.removeItem("rememberedUsername");
        }

        feedback.innerHTML =
            '<div class="alert alert-success">Login successful!</div>';

        setTimeout(function () {
            window.location.href = "dashboard.html";
        }, 1000);

    } else {
        feedback.innerHTML =
            '<div class="alert alert-danger">Invalid username or password.</div>';
    }
});
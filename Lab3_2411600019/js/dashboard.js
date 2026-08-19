// Check if the user is logged in
const isLoggedIn = localStorage.getItem("isLoggedIn");

if (isLoggedIn !== "true") {
    window.location.href = "index.html";
}

// Display username
const username = localStorage.getItem("username");

if (username) {
    document.getElementById("userName").textContent = username;
}

const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

let timeGreeting = "Hello";

if (hour < 12) {
    timeGreeting = "Good Morning";
} else if (hour < 18) {
    timeGreeting = "Good Afternoon";
} else {
    timeGreeting = "Good Evening";
}

if (greeting) {
    greeting.textContent = `${timeGreeting}, ${username}!`;
}

// Logout
const logoutBtn = document.getElementById("logoutBtn");

logoutBtn.addEventListener("click", function () {
    localStorage.removeItem("isLoggedIn");
    localStorage.removeItem("username");

    window.location.href = "index.html";
});

// Recent Activity Table
const activities = [
    {
        date: "2026-08-19",
        activity: "Submitted Web Systems Assignment",
        status: "Completed"
    },
    {
        date: "2026-08-18",
        activity: "Viewed Grades",
        status: "Completed"
    },
    {
        date: "2026-08-17",
        activity: "Opened My Courses",
        status: "Active"
    },
    {
        date: "2026-08-16",
        activity: "Checked Assignment Deadline",
        status: "Pending"
    }
];

const activityTableBody = document.getElementById("activityTableBody");

activities.forEach(function (item) {
    const row = document.createElement("tr");

    row.innerHTML = `
        <td>${item.date}</td>
        <td>${item.activity}</td>
        <td>${item.status}</td>
    `;

    activityTableBody.appendChild(row);
});